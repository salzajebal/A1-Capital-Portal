import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useGetTelegramSettings,
  useUpdateTelegramSettings,
  useDetectTelegramChats,
  useTestTelegramNotification,
} from "@workspace/api-client-react";
import { useAdminToken } from "@/hooks/use-admin-auth";
import { useToast } from "@/hooks/use-toast";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Loader2, BellRing, RefreshCw } from "lucide-react";

const telegramFormSchema = z.object({
  botToken: z.string().min(1, "봇 토큰을 입력해주세요."),
  chatId: z.string().optional().nullable(),
  enabled: z.boolean(),
});

export function TelegramSettings() {
  const { getAuthHeaders } = useAdminToken();
  const { toast } = useToast();
  const [debouncedToken, setDebouncedToken] = useState("");

  const { data: settings, isLoading: isLoadingSettings } = useGetTelegramSettings({
    request: { headers: getAuthHeaders() },
  });

  const updateMutation = useUpdateTelegramSettings({
    request: { headers: getAuthHeaders() },
  });

  const detectMutation = useDetectTelegramChats({
    request: { headers: getAuthHeaders() },
  });

  const testMutation = useTestTelegramNotification({
    request: { headers: getAuthHeaders() },
  });

  const form = useForm<z.infer<typeof telegramFormSchema>>({
    resolver: zodResolver(telegramFormSchema),
    defaultValues: {
      botToken: "",
      chatId: "",
      enabled: false,
    },
  });

  useEffect(() => {
    if (settings) {
      form.reset({
        botToken: settings.botToken || "",
        chatId: settings.chatId || "",
        enabled: settings.enabled || false,
      });
    }
  }, [settings, form]);

  const currentBotToken = form.watch("botToken");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedToken(currentBotToken);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentBotToken]);

  useEffect(() => {
    if (debouncedToken && debouncedToken.length > 20) {
      detectMutation.mutate({ data: { botToken: debouncedToken } });
    }
  }, [debouncedToken]);

  const onSubmit = (data: z.infer<typeof telegramFormSchema>) => {
    updateMutation.mutate(
      { data: { ...data, chatId: data.chatId || null } },
      {
        onSuccess: () => {
          toast({ title: "저장되었습니다.", description: "텔레그램 설정이 업데이트되었습니다." });
        },
        onError: () => {
          toast({ variant: "destructive", title: "오류 발생", description: "설정 저장에 실패했습니다." });
        },
      }
    );
  };

  const handleTest = () => {
    testMutation.mutate(undefined, {
      onSuccess: () => {
        toast({ title: "테스트 알림 전송", description: "텔레그램으로 테스트 메시지를 전송했습니다." });
      },
      onError: () => {
        toast({ variant: "destructive", title: "오류 발생", description: "테스트 메시지 전송에 실패했습니다." });
      },
    });
  };

  if (isLoadingSettings) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const detectedChats = detectMutation.data?.chats || [];

  return (
    <Card className="bg-card border-white/10">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <BellRing className="w-5 h-5 text-primary" />
          텔레그램 알림 설정
        </CardTitle>
        <CardDescription>
          새로운 상담 신청이 접수될 때 텔레그램으로 실시간 알림을 받을 수 있습니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="enabled"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border border-white/10 p-4 bg-background/50">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">알림 활성화</FormLabel>
                    <FormDescription>
                      새로운 신청건에 대한 텔레그램 알림을 켜거나 끕니다.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="botToken"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bot Token</FormLabel>
                  <FormControl>
                    <Input placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz" className="bg-background/50 border-white/10 font-mono" {...field} />
                  </FormControl>
                  <FormDescription>
                    @BotFather를 통해 생성한 봇 토큰을 입력하세요. 입력 시 자동으로 채팅방 목록을 불러옵니다.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="chatId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>채팅방 (Chat ID)</FormLabel>
                  <div className="flex gap-2">
                    <Select onValueChange={field.onChange} value={field.value || ""} disabled={detectMutation.isPending}>
                      <FormControl>
                        <SelectTrigger className="bg-background/50 border-white/10 font-mono">
                          <SelectValue placeholder="알림을 받을 채팅방을 선택하세요" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {detectedChats.map((chat) => (
                          <SelectItem key={chat.id} value={chat.id}>
                            {chat.title} ({chat.type}) - {chat.id}
                          </SelectItem>
                        ))}
                        {field.value && !detectedChats.find(c => c.id === field.value) && (
                          <SelectItem value={field.value}>현재 설정된 ID: {field.value}</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => currentBotToken && detectMutation.mutate({ data: { botToken: currentBotToken } })}
                      disabled={!currentBotToken || detectMutation.isPending}
                    >
                      <RefreshCw className={`w-4 h-4 ${detectMutation.isPending ? 'animate-spin' : ''}`} />
                    </Button>
                  </div>
                  <FormDescription>
                    봇이 참여하고 있는 채팅방 또는 채널입니다. (봇을 먼저 해당 채팅방에 초대하고 메시지를 남겨야 인식됩니다)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-4 pt-4 border-t border-white/10">
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                설정 저장
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={handleTest}
                disabled={testMutation.isPending || !settings?.enabled || !settings?.chatId}
              >
                {testMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                테스트 알림 보내기
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
