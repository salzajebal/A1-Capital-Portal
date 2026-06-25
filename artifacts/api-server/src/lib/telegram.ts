import { db, telegramSettingsTable } from "@workspace/db";

interface ApplicationData {
  id: number;
  name: string;
  phone: string;
  age: string;
  incomeStatus: string;
  loanAmount: string;
  status: string;
  createdAt: string;
}

export async function getTelegramConfig() {
  const [settings] = await db.select().from(telegramSettingsTable).limit(1);
  return settings ?? null;
}

export async function sendTelegramNotification(application: ApplicationData): Promise<void> {
  const settings = await getTelegramConfig();
  if (!settings || !settings.enabled || !settings.botToken || !settings.chatId) {
    return;
  }

  const ageLabel = application.age;
  const incomeLabel = application.incomeStatus;
  const amountLabel = application.loanAmount;

  const message = `🔔 *새 대출 신청이 접수되었습니다*

📋 *신청번호:* #${application.id}
👤 *성함:* ${application.name}
📞 *연락처:* ${application.phone}
📅 *연령:* ${ageLabel}
💼 *소득/연체 현황:* ${incomeLabel}
💰 *대출 상담 금액:* ${amountLabel}
🕐 *신청일시:* ${new Date(application.createdAt).toLocaleString("ko-KR", { timeZone: "Asia/Seoul" })}

👉 어드민 패널에서 확인하세요.`;

  const url = `https://api.telegram.org/bot${settings.botToken}/sendMessage`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: settings.chatId,
      text: message,
      parse_mode: "Markdown",
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Telegram API error: ${err}`);
  }
}

export async function fetchTelegramChats(botToken: string): Promise<{
  chats: { id: string; title: string; type: string }[];
  botUsername: string | null;
}> {
  const meUrl = `https://api.telegram.org/bot${botToken}/getMe`;
  const meRes = await fetch(meUrl);
  if (!meRes.ok) {
    throw new Error("Invalid bot token");
  }
  const meData = (await meRes.json()) as { ok: boolean; result: { username: string } };
  const botUsername = meData.ok ? meData.result.username : null;

  const updatesUrl = `https://api.telegram.org/bot${botToken}/getUpdates?limit=100`;
  const updatesRes = await fetch(updatesUrl);
  if (!updatesRes.ok) {
    return { chats: [], botUsername };
  }

  const updatesData = (await updatesRes.json()) as {
    ok: boolean;
    result: {
      message?: {
        chat: { id: number; title?: string; first_name?: string; type: string };
      };
      channel_post?: {
        chat: { id: number; title?: string; first_name?: string; type: string };
      };
    }[];
  };

  const chatMap = new Map<string, { id: string; title: string; type: string }>();

  if (updatesData.ok) {
    for (const update of updatesData.result) {
      const chat = update.message?.chat || update.channel_post?.chat;
      if (chat) {
        const id = String(chat.id);
        const title = chat.title || chat.first_name || `Chat ${id}`;
        chatMap.set(id, { id, title, type: chat.type });
      }
    }
  }

  return {
    chats: Array.from(chatMap.values()),
    botUsername,
  };
}
