import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSubmitApplication } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(1, "성함을 입력해주세요."),
  phone: z.string().min(9, "올바른 연락처를 입력해주세요."),
  age: z.string().min(1, "연령대를 선택해주세요."),
  incomeStatus: z.string().min(1, "소득 상태를 선택해주세요."),
  loanAmount: z.string().min(1, "대출 희망 금액을 선택해주세요."),
});

export function ApplicationForm() {
  const { toast } = useToast();
  const submitMutation = useSubmitApplication();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      age: "",
      incomeStatus: "",
      loanAmount: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    submitMutation.mutate(
      { data },
      {
        onSuccess: () => {
          toast({
            title: "신청이 완료되었습니다.",
            description: "빠른 시일 내에 전문 상담원이 연락드리겠습니다.",
          });
          form.reset();
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "오류가 발생했습니다.",
            description: "잠시 후 다시 시도해주세요.",
          });
        },
      }
    );
  };

  return (
    <div className="bg-card/50 backdrop-blur-md border border-primary/20 p-6 md:p-8 rounded-2xl shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-2">프리미엄 비대면 상담 신청</h3>
        <p className="text-muted-foreground text-sm">정보는 안전하게 보호되며, 당일 심사가 진행됩니다.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">성함</FormLabel>
                <FormControl>
                  <Input placeholder="홍길동" className="bg-background/50 border-white/10 focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">연락처</FormLabel>
                <FormControl>
                  <Input placeholder="010-0000-0000" className="bg-background/50 border-white/10 focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">연령대</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-background/50 border-white/10 focus-visible:ring-primary">
                      <SelectValue placeholder="연령대를 선택해주세요" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-card border-white/10">
                    <SelectItem value="20대">20대</SelectItem>
                    <SelectItem value="30대">30대</SelectItem>
                    <SelectItem value="40대">40대</SelectItem>
                    <SelectItem value="50대">50대</SelectItem>
                    <SelectItem value="60대 이상">60대 이상</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="incomeStatus"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">소득 및 연체 상태</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-background/50 border-white/10 focus-visible:ring-primary">
                      <SelectValue placeholder="상태를 선택해주세요" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-card border-white/10">
                    <SelectItem value="직장 소득 있음">직장 소득 있음</SelectItem>
                    <SelectItem value="연체 중 (3개월 이상)">연체 중 (3개월 이상)</SelectItem>
                    <SelectItem value="연체 중 (연체 여부 미확정)">연체 중 (연체 여부 미확정)</SelectItem>
                    <SelectItem value="무직 (3개월 이전 소득 있음)">무직 (3개월 이전 소득 있음)</SelectItem>
                    <SelectItem value="무직 (소득 없음)">무직 (소득 없음)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="loanAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">희망 대출 금액</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-background/50 border-white/10 focus-visible:ring-primary">
                      <SelectValue placeholder="금액을 선택해주세요" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-card border-white/10">
                    <SelectItem value="100만원 이하 소액 대출">100만원 이하 소액 대출</SelectItem>
                    <SelectItem value="100만원 이상 대출">100만원 이상 대출</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full h-12 text-lg font-bold tracking-wider bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all"
            disabled={submitMutation.isPending}
          >
            {submitMutation.isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
            상담 신청하기
          </Button>
          
          <p className="text-xs text-center text-muted-foreground mt-4">
            상담 신청 시 개인정보 수집 및 이용에 동의하는 것으로 간주합니다.
          </p>
        </form>
      </Form>
    </div>
  );
}
