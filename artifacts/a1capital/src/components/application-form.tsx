import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSubmitApplication } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Shield } from "lucide-react";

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
    defaultValues: { name: "", phone: "", age: "", incomeStatus: "", loanAmount: "" },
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
    <div className="relative">
      {/* Gold glow behind card */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#c9a84c]/20 to-transparent blur-3xl -z-10 rounded-[2rem]"></div>

      <div className="bg-black/40 border border-yellow-900/30 backdrop-blur-xl rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        {/* Gold top bar */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#c9a84c] via-[#e8c96a] to-[#7c6f3e]"></div>

        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">무료 안심 한도조회</h3>
          <p className="text-sm text-gray-400">신용점수에 영향을 주지 않습니다.</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-300 text-sm font-medium">성함</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="홍길동"
                      className="h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-[#c9a84c] focus-visible:border-[#c9a84c] rounded-lg"
                      {...field}
                    />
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
                  <FormLabel className="text-gray-300 text-sm font-medium">연락처</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="010-0000-0000"
                      className="h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-[#c9a84c] focus-visible:border-[#c9a84c] rounded-lg"
                      {...field}
                    />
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
                  <FormLabel className="text-gray-300 text-sm font-medium">연령대</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-12 bg-white/5 border-white/10 text-white focus:ring-[#c9a84c] rounded-lg">
                        <SelectValue placeholder="연령대를 선택해주세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-[#1a1a1a] border-yellow-900/30">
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
                  <FormLabel className="text-gray-300 text-sm font-medium">소득 및 연체 상태</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-12 bg-white/5 border-white/10 text-white focus:ring-[#c9a84c] rounded-lg">
                        <SelectValue placeholder="상태를 선택해주세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-[#1a1a1a] border-yellow-900/30">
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
                  <FormLabel className="text-gray-300 text-sm font-medium">희망 대출 금액</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-12 bg-white/5 border-white/10 text-white focus:ring-[#c9a84c] rounded-lg">
                        <SelectValue placeholder="금액을 선택해주세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-[#1a1a1a] border-yellow-900/30">
                      <SelectItem value="100만원 이하 소액 대출">100만원 이하 소액 대출</SelectItem>
                      <SelectItem value="100만원 이상 대출">100만원 이상 대출</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full h-14 rounded-lg bg-gradient-to-r from-[#c9a84c] to-[#7c6f3e] hover:from-[#d4b55c] hover:to-[#8c7e47] text-black font-bold text-lg shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:shadow-[0_0_30px_rgba(201,168,76,0.5)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
                상담 신청하기
              </button>
            </div>

            <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1">
              <Shield className="w-3 h-3" />
              입력하신 정보는 안전하게 암호화되어 전송됩니다.
            </p>
          </form>
        </Form>
      </div>
    </div>
  );
}
