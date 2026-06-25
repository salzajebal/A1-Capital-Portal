import { useForm, Controller } from "react-hook-form";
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
  carrier: z.string().optional(),
  age: z.string().min(1, "연령대를 선택해주세요."),
  incomeStatus: z.string().min(1, "소득 상태를 선택해주세요."),
  loanAmount: z.string().min(1, "대출 희망 금액을 선택해주세요."),
  basicLivelihood: z.string().optional(),
  fourInsurances: z.string().optional(),
  disabilityRegistered: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

function OXToggle({ label, value, onChange }: { label: string; value?: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <p className="text-gray-700 text-xs font-semibold">{label}</p>
      <div className="flex gap-1.5">
        {["O", "X"].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`flex-1 h-10 rounded-xl border text-sm font-black transition-all ${
              value === opt
                ? "bg-[#39ff14] border-[#39ff14] text-black shadow-[0_0_12px_rgba(57,255,20,0.35)]"
                : "bg-gray-50 border-gray-200 text-gray-400 hover:border-[#39ff14]/50 hover:text-[#2ecc0e]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ApplicationForm() {
  const { toast } = useToast();
  const submitMutation = useSubmitApplication();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "", carrier: "", age: "", incomeStatus: "", loanAmount: "", basicLivelihood: "", fourInsurances: "", disabilityRegistered: "" },
  });

  const onSubmit = (data: FormValues) => {
    submitMutation.mutate(
      { data: { name: data.name, phone: data.phone, carrier: data.carrier || null, age: data.age, incomeStatus: data.incomeStatus, loanAmount: data.loanAmount, basicLivelihood: data.basicLivelihood || null, fourInsurances: data.fourInsurances || null, disabilityRegistered: data.disabilityRegistered || null } },
      {
        onSuccess: () => { toast({ title: "신청이 완료되었습니다.", description: "빠른 시일 내에 전문 상담원이 연락드리겠습니다." }); form.reset(); },
        onError: () => { toast({ variant: "destructive", title: "오류가 발생했습니다.", description: "잠시 후 다시 시도해주세요." }); },
      }
    );
  };

  const inputClass = "h-11 bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#39ff14]/30 focus-visible:border-[#39ff14] rounded-xl text-sm";
  const selectTriggerClass = "h-11 bg-gray-50 border-gray-200 text-gray-900 focus:ring-[#39ff14]/30 rounded-xl text-sm";

  return (
    <div className="w-full max-w-xl bg-white rounded-3xl shadow-[0_8px_60px_rgba(0,0,0,0.10)] border border-gray-100 p-8 md:p-10">
      {/* top accent line */}
      <div className="w-full h-1.5 bg-gradient-to-r from-[#39ff14] to-[#22c55e] rounded-full mb-7" />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

          {/* 성함 */}
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 text-sm font-semibold">성함</FormLabel>
              <FormControl>
                <Input placeholder="홍길동" className={inputClass} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          {/* 연락처 + 통신사 */}
          <div className="grid grid-cols-2 gap-3">
            <FormField control={form.control} name="phone" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 text-sm font-semibold">연락처</FormLabel>
                <FormControl>
                  <Input placeholder="010-0000-0000" className={inputClass} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="carrier" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 text-sm font-semibold">통신사</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger className={selectTriggerClass}><SelectValue placeholder="선택" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="SKT">SKT</SelectItem>
                    <SelectItem value="KT">KT</SelectItem>
                    <SelectItem value="LGU+">LGU+</SelectItem>
                    <SelectItem value="알뜰폰(SKT)">알뜰폰 (SKT)</SelectItem>
                    <SelectItem value="알뜰폰(KT)">알뜰폰 (KT)</SelectItem>
                    <SelectItem value="알뜰폰(LGU+)">알뜰폰 (LGU+)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          {/* 연령대 + 희망 대출 금액 */}
          <div className="grid grid-cols-2 gap-3">
            <FormField control={form.control} name="age" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 text-sm font-semibold">연령대</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger className={selectTriggerClass}><SelectValue placeholder="선택" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="20대">20대</SelectItem>
                    <SelectItem value="30대">30대</SelectItem>
                    <SelectItem value="40대">40대</SelectItem>
                    <SelectItem value="50대">50대</SelectItem>
                    <SelectItem value="60대 이상">60대 이상</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="loanAmount" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 text-sm font-semibold">희망 대출 금액</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger className={selectTriggerClass}><SelectValue placeholder="선택" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="500만원 이하">500만원 이하</SelectItem>
                    <SelectItem value="500만원 이상">500만원 이상</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          {/* 소득 및 연체 상태 */}
          <FormField control={form.control} name="incomeStatus" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 text-sm font-semibold">소득 및 연체 상태</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl><SelectTrigger className={selectTriggerClass}><SelectValue placeholder="현재 상황을 선택해주세요" /></SelectTrigger></FormControl>
                <SelectContent>
                  <SelectItem value="직장 소득 있음">직장 소득 있음</SelectItem>
                  <SelectItem value="연체 중 (3개월 이상)">연체 중 (3개월 이상)</SelectItem>
                  <SelectItem value="연체 중 (연체 여부 미확정)">연체 중 (연체 여부 미확정)</SelectItem>
                  <SelectItem value="무직 (3개월 이전 소득 있음)">무직 (3개월 이전 소득 있음)</SelectItem>
                  <SelectItem value="무직 (소득 없음)">무직 (소득 없음)</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />

          {/* O/X 토글 3개 */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            <Controller control={form.control} name="basicLivelihood" render={({ field }) => (
              <OXToggle label="기초/의료수급자" value={field.value} onChange={field.onChange} />
            )} />
            <Controller control={form.control} name="fourInsurances" render={({ field }) => (
              <OXToggle label="사대보험" value={field.value} onChange={field.onChange} />
            )} />
            <Controller control={form.control} name="disabilityRegistered" render={({ field }) => (
              <OXToggle label="장애인 등록" value={field.value} onChange={field.onChange} />
            )} />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitMutation.isPending}
              className="w-full h-13 py-3.5 rounded-xl bg-[#39ff14] hover:bg-[#55ff30] text-black font-black text-base shadow-[0_4px_20px_rgba(57,255,20,0.35)] hover:shadow-[0_6px_30px_rgba(57,255,20,0.5)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
              상담 신청하기 →
            </button>
          </div>

          <p className="text-xs text-center text-gray-400 flex items-center justify-center gap-1">
            <Shield className="w-3 h-3" />
            입력하신 정보는 안전하게 암호화되어 전송됩니다.
          </p>
        </form>
      </Form>
    </div>
  );
}
