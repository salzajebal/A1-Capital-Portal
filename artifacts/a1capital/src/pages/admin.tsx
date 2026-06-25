import { useAdminToken } from "@/hooks/use-admin-auth";
import { useAdminLogin, useGetAdminStats, useListApplications, useUpdateApplicationStatus, useDeleteApplication, getGetAdminStatsQueryKey, getListApplicationsQueryKey } from "@workspace/api-client-react";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, ShieldCheck, Users, Clock, CheckCircle, XCircle, Trash2 } from "lucide-react";

import { TelegramSettings } from "@/components/telegram-settings";

const loginSchema = z.object({
  id: z.string().min(1, "아이디를 입력해주세요."),
  password: z.string().min(1, "비밀번호를 입력해주세요."),
});

export default function AdminPage() {
  const { token, setToken, getAuthHeaders } = useAdminToken();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const loginMutation = useAdminLogin();
  
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { id: "", password: "" },
  });

  const onLogin = (data: z.infer<typeof loginSchema>) => {
    loginMutation.mutate({ data }, {
      onSuccess: (res) => {
        if (res.success && res.token) {
          setToken(res.token);
          toast({ title: "로그인 성공" });
        } else {
          toast({ variant: "destructive", title: "로그인 실패", description: "비밀번호가 일치하지 않습니다." });
        }
      },
      onError: () => {
        toast({ variant: "destructive", title: "로그인 실패", description: "비밀번호가 일치하지 않습니다." });
      }
    });
  };

  const handleLogout = () => {
    setToken(null);
  };

  // Queries
  const { data: stats, isLoading: isLoadingStats, isError: isStatsError } = useGetAdminStats({
    query: {
      enabled: !!token,
      refetchInterval: 30000,
      queryKey: getGetAdminStatsQueryKey(),
    },
    request: { headers: getAuthHeaders() },
  });

  const { data: appsData, isLoading: isLoadingApps } = useListApplications({}, {
    query: {
      enabled: !!token,
      refetchInterval: 30000,
      queryKey: getListApplicationsQueryKey({}),
    },
    request: { headers: getAuthHeaders() },
  });

  const updateStatusMutation = useUpdateApplicationStatus({
    request: { headers: getAuthHeaders() },
  });

  const deleteMutation = useDeleteApplication({
    request: { headers: getAuthHeaders() },
  });

  const handleStatusChange = (id: number, newStatus: string) => {
    updateStatusMutation.mutate({ id, data: { status: newStatus } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey({}) });
        queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
        toast({ title: "상태가 변경되었습니다." });
      },
      onError: () => {
        toast({ variant: "destructive", title: "상태 변경 실패" });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("정말 이 신청건을 삭제하시겠습니까?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey({}) });
          queryClient.invalidateQueries({ queryKey: getGetAdminStatsQueryKey() });
          toast({ title: "삭제되었습니다." });
        },
        onError: () => {
          toast({ variant: "destructive", title: "삭제 실패" });
        }
      });
    }
  };

  // If token is invalid (401 on stats), clear it
  if (isStatsError && token) {
    setToken(null);
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        </div>
        
        <Card className="w-full max-w-md z-10 border-white/10 bg-card/50 backdrop-blur-xl">
          <CardHeader className="space-y-2 text-center pb-8">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-serif text-primary">A1 Capital</CardTitle>
            <CardDescription className="text-muted-foreground">관리자 시스템에 로그인하세요</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onLogin)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>아이디</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="아이디 입력" className="bg-background/50 border-white/10" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>비밀번호</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" className="bg-background/50 border-white/10" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full mt-2" disabled={loginMutation.isPending}>
                  {loginMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  로그인
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif text-primary">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">에이원캐피탈 관리자 시스템</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="border-white/10 text-muted-foreground hover:text-white">
            로그아웃
          </Button>
        </div>

        {isLoadingStats ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-pulse">
            {[1,2,3,4].map(i => <div key={i} className="h-32 bg-white/5 rounded-xl"></div>)}
          </div>
        ) : stats ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card className="bg-card/50 border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" /> 전체 신청
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalApplications}</div>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" /> 금일 신청
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-emerald-400">{stats.todayApplications}</div>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" /> 대기중
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-amber-400">{stats.pendingApplications}</div>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" /> 승인됨
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{stats.approvedApplications}</div>
              </CardContent>
            </Card>
            <Card className="bg-card/50 border-white/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-destructive" /> 거절됨
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-destructive">{stats.rejectedApplications}</div>
              </CardContent>
            </Card>
          </div>
        ) : null}

        <Tabs defaultValue="applications" className="w-full">
          <TabsList className="bg-card/50 border border-white/10 p-1">
            <TabsTrigger value="applications">상담 신청 내역</TabsTrigger>
            <TabsTrigger value="settings">알림 설정</TabsTrigger>
          </TabsList>
          
          <TabsContent value="applications" className="mt-6">
            <Card className="bg-card/50 border-white/10">
              <CardHeader>
                <CardTitle>상담 신청 목록</CardTitle>
                <CardDescription>가장 최근에 접수된 신청건부터 표시됩니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border border-white/10 overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-background/50">
                      <TableRow className="border-white/10">
                        <TableHead>신청일시</TableHead>
                        <TableHead>성함</TableHead>
                        <TableHead>연락처</TableHead>
                        <TableHead>통신사</TableHead>
                        <TableHead>연령대</TableHead>
                        <TableHead>소득 상태</TableHead>
                        <TableHead>대출 금액</TableHead>
                        <TableHead>기초/의료수급자</TableHead>
                        <TableHead>사대보험</TableHead>
                        <TableHead>장애인 등록</TableHead>
                        <TableHead>상태</TableHead>
                        <TableHead className="text-right">관리</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoadingApps ? (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center py-8">
                            <Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" />
                          </TableCell>
                        </TableRow>
                      ) : appsData?.applications.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                            접수된 신청건이 없습니다.
                          </TableCell>
                        </TableRow>
                      ) : (
                        appsData?.applications.map((app) => (
                          <TableRow key={app.id} className="border-white/10">
                            <TableCell className="whitespace-nowrap">
                              {format(new Date(app.createdAt), "yy.MM.dd HH:mm")}
                            </TableCell>
                            <TableCell className="font-medium">{app.name}</TableCell>
                            <TableCell>{app.phone}</TableCell>
                            <TableCell>{app.carrier ?? "-"}</TableCell>
                            <TableCell>{app.age}</TableCell>
                            <TableCell className="max-w-[150px] truncate" title={app.incomeStatus}>{app.incomeStatus}</TableCell>
                            <TableCell>{app.loanAmount}</TableCell>
                            <TableCell className="text-center">{app.basicLivelihood ?? "-"}</TableCell>
                            <TableCell className="text-center">{app.fourInsurances ?? "-"}</TableCell>
                            <TableCell className="text-center">{app.disabilityRegistered ?? "-"}</TableCell>
                            <TableCell>
                              <Select 
                                value={app.status} 
                                onValueChange={(v) => handleStatusChange(app.id, v)}
                              >
                                <SelectTrigger className="h-8 text-xs bg-background/50 border-white/10 w-[110px]">
                                  <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${
                                      app.status === 'PENDING' ? 'bg-amber-500' :
                                      app.status === 'APPROVED' ? 'bg-primary' : 'bg-destructive'
                                    }`} />
                                    <span>
                                      {app.status === 'PENDING' ? '대기중' : app.status === 'APPROVED' ? '승인됨' : '거절됨'}
                                    </span>
                                  </div>
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="PENDING">대기중</SelectItem>
                                  <SelectItem value="APPROVED">승인됨</SelectItem>
                                  <SelectItem value="REJECTED">거절됨</SelectItem>
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(app.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="settings" className="mt-6">
            <TelegramSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
