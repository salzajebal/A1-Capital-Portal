import { Router } from "express";
import { db, telegramSettingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { adminAuth } from "../middlewares/adminAuth";
import { getTelegramConfig, fetchTelegramChats, sendTelegramNotification } from "../lib/telegram";
import { UpdateTelegramSettingsBody } from "@workspace/api-zod";

const router = Router();

router.get("/admin/telegram", adminAuth, async (req, res) => {
  try {
    const settings = await getTelegramConfig();
    res.json({
      botToken: settings?.botToken ?? null,
      chatId: settings?.chatId ?? null,
      enabled: settings?.enabled ?? false,
      botUsername: settings?.botUsername ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get telegram settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/admin/telegram", adminAuth, async (req, res) => {
  try {
    const parsed = UpdateTelegramSettingsBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request body" });
      return;
    }

    const { botToken, chatId, enabled } = parsed.data;

    let botUsername: string | null = null;
    if (botToken) {
      try {
        const meRes = await fetch(`https://api.telegram.org/bot${botToken}/getMe`);
        if (meRes.ok) {
          const meData = (await meRes.json()) as { ok: boolean; result: { username: string } };
          if (meData.ok) botUsername = meData.result.username;
        }
      } catch {
        req.log.warn("Could not fetch bot username");
      }
    }

    const existing = await getTelegramConfig();
    let settings;

    if (existing) {
      const [updated] = await db
        .update(telegramSettingsTable)
        .set({
          botToken,
          chatId: chatId ?? null,
          enabled,
          botUsername,
          updatedAt: new Date(),
        })
        .where(eq(telegramSettingsTable.id, existing.id))
        .returning();
      settings = updated;
    } else {
      const [inserted] = await db
        .insert(telegramSettingsTable)
        .values({ botToken, chatId: chatId ?? null, enabled, botUsername })
        .returning();
      settings = inserted;
    }

    res.json({
      botToken: settings?.botToken ?? null,
      chatId: settings?.chatId ?? null,
      enabled: settings?.enabled ?? false,
      botUsername: settings?.botUsername ?? null,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update telegram settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/admin/telegram/detect-chats", adminAuth, async (req, res) => {
  try {
    const settings = await getTelegramConfig();
    if (!settings?.botToken) {
      res.status(400).json({ error: "Bot token not configured" });
      return;
    }
    const result = await fetchTelegramChats(settings.botToken);
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to detect telegram chats");
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to detect chats" });
  }
});

router.post("/admin/telegram/test", adminAuth, async (req, res) => {
  try {
    const settings = await getTelegramConfig();
    if (!settings?.botToken || !settings.chatId) {
      res.status(400).json({ error: "Telegram not fully configured" });
      return;
    }
    if (!settings.enabled) {
      res.status(400).json({ error: "Telegram notifications are disabled" });
      return;
    }
    await sendTelegramNotification({
      id: 0,
      name: "테스트 신청자",
      phone: "010-0000-0000",
      age: "30대",
      incomeStatus: "직장 소득 있음",
      loanAmount: "100만원 이상 대출",
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    res.json({ success: true, message: "테스트 알림이 발송되었습니다" });
  } catch (err) {
    req.log.error({ err }, "Failed to send test notification");
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to send test" });
  }
});

export default router;
