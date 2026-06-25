import { ApplicationForm } from "@/components/application-form";
import { CheckCircle2, ChevronRight, TrendingUp, Clock } from "lucide-react";

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen font-['Noto_Sans_KR'] overflow-x-hidden">

      {/* ── NAVBAR ───────────────────────────────────────── */}
      <nav className="bg-black sticky top-0 z-50 px-6 h-16 flex items-center justify-between">
        <span className="text-white text-lg font-bold tracking-tight">
          에이원캐피탈 <span className="text-[#39ff14]">👍</span>
        </span>
        <button
          onClick={scrollToForm}
          className="border border-[#39ff14] text-[#39ff14] px-5 py-2 rounded-full font-bold text-sm hover:bg-[#39ff14] hover:text-black transition-all"
        >
          무료 상담 신청
        </button>
      </nav>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="bg-black min-h-[90vh] flex flex-col justify-center px-6 md:px-14 lg:px-20 pb-0 pt-10 relative overflow-hidden">
        {/* faint green glow behind text */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#39ff14]/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#39ff14]/40 text-[#39ff14] text-xs font-semibold mb-8 w-max">
          <span className="w-2 h-2 rounded-full bg-[#39ff14] animate-pulse" />
          승인율 1위 · 당일 입금 보장
        </div>

        {/* Massive headline */}
        <div className="space-y-[-0.05em]">
          <h1 className="text-[clamp(80px,18vw,220px)] font-black leading-none text-[#39ff14] tracking-tighter">
            에이원
          </h1>
          <h1 className="text-[clamp(80px,18vw,220px)] font-black leading-none text-white tracking-tighter">
            캐피탈
          </h1>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="text-gray-400 text-lg md:text-xl">
            무직자 · 저신용 · 연체자도 <span className="text-[#39ff14] font-bold">당일 승인</span>
          </span>
        </div>
        <p className="text-gray-500 text-base md:text-lg mt-2 mb-10">
          복잡한 절차 없이 비대면으로 진행합니다.
        </p>

        <button
          onClick={scrollToForm}
          className="inline-flex items-center gap-2 w-max px-8 py-4 bg-[#39ff14] text-black font-black text-lg rounded-full hover:bg-[#55ff30] transition-all shadow-[0_0_30px_rgba(57,255,20,0.35)] hover:shadow-[0_0_50px_rgba(57,255,20,0.55)] transform hover:-translate-y-0.5"
        >
          지금 바로 무료 상담 신청 →
        </button>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 border-t border-white/10 -mx-6 md:-mx-14 lg:-mx-20">
          {[
            { top: "모든 절차", bottom: "비대면 진행" },
            { top: "당일 승인", bottom: <span className="text-[#39ff14] font-black">높은 승인률</span> },
            { top: "누적 승인", bottom: "8,400+건" },
          ].map((stat, i) => (
            <div key={i} className="py-7 px-6 md:px-10 border-r border-white/10 last:border-r-0">
              <p className="text-gray-500 text-xs md:text-sm mb-1">{stat.top}</p>
              <p className="text-white font-black text-lg md:text-xl">{stat.bottom}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FORM SECTION (흰 배경) ────────────────────────── */}
      <section id="apply-form" className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section heading */}
          <div className="text-center mb-12">
            <p className="text-[#39ff14] font-bold text-sm mb-2 tracking-widest uppercase">
              무직자 · 저신용자 · 연체자도 유연하게 가능
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-black">비대면 상담 신청</h2>
            <p className="text-gray-400 mt-3 text-base">아래 정보를 입력하시면 전문 상담원이 빠르게 연락드립니다.</p>
          </div>

          {/* Form card — adapted for white bg */}
          <div className="flex justify-center">
            <ApplicationForm />
          </div>
        </div>
      </section>

      {/* ── TRUST SECTION ────────────────────────────────── */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-12 text-center">
            에이원캐피탈이 <span className="text-[#39ff14]">다른 이유</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { num: "01", title: "선입금 절대 없음", desc: "어떠한 명목으로도 선입금을 요구하지 않습니다. 이를 요구하는 곳은 사기입니다." },
              { num: "02", title: "당일 심사 당일 입금", desc: "상담 완료 후 자체 심사를 통해 빠르면 1시간 이내 계좌 입금." },
              { num: "03", title: "100% 비대면 진행", desc: "지점 방문 없이 스마트폰 하나로 모든 과정을 완료할 수 있습니다." },
              { num: "04", title: "철저한 비밀보장", desc: "모든 상담 기록은 암호화 처리되어 외부로 절대 유출되지 않습니다." },
            ].map((item, i) => (
              <div key={i} className="border border-white/10 rounded-2xl p-8 hover:border-[#39ff14]/40 hover:bg-white/[0.02] transition-all group">
                <span className="text-[#39ff14]/40 font-black text-sm tracking-widest group-hover:text-[#39ff14]/70 transition-colors">{item.num}</span>
                <h3 className="text-white font-black text-xl mt-2 mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────── */}
      <section className="bg-[#0a0a0a] py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-white mb-10 text-center">실제 고객 후기</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { name: "김OO", tag: "당일 1,500만원 승인", content: "타사에서 연체 기록 때문에 여러 번 거절당했는데, 이곳은 당일 바로 승인해주셨습니다. 급한 불을 껐습니다." },
              { name: "이OO", tag: "비대면 500만원 승인", content: "지점 방문 없이 스마트폰 하나로 끝났습니다. 과정도 깔끔하고 상담원분도 친절하셨어요." },
              { name: "박OO", tag: "프리랜서 1,000만원 승인", content: "소득 증빙이 애매한 프리랜서라 반신반의했는데 바로 승인. 상담원분이 친절하게 도와주셨어요." },
              { name: "최OO", tag: "소액 300만원 당일 입금", content: "아침에 신청했더니 오후에 바로 입금됐습니다. 불필요한 질문 없이 깔끔하게 처리해주셨습니다." },
            ].map((r, i) => (
              <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 hover:border-[#39ff14]/30 transition-colors">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-[#39ff14]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">"{r.content}"</p>
                <div>
                  <p className="text-white font-bold text-sm">{r.name} 고객님</p>
                  <p className="text-[#39ff14] text-xs mt-0.5">{r.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOAN INFO TABLE ──────────────────────────────── */}
      <section className="bg-white py-20 px-6 border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-black mb-8 text-center">대출 상품 안내</h2>
          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <table className="w-full text-sm">
              <tbody>
                {[
                  { label: "대출 한도", value: "최소 100만원 ~ 최대 1억원 (신용도에 따라 차등)" },
                  { label: "대출 금리", value: "연 4.95% ~ 연 20% 이내 (법정 최고금리 준수)" },
                  { label: "대출 기간", value: "12개월 ~ 최대 60개월" },
                  { label: "상환 방법", value: "원리금균등분할상환, 만기일시상환 선택 가능" },
                  { label: "수수료", value: "취급 수수료 및 중도상환수수료 없음" },
                ].map((row, i, arr) => (
                  <tr key={i} className={i !== arr.length - 1 ? "border-b border-gray-100" : ""}>
                    <th className="py-5 px-6 bg-gray-50 w-1/3 text-left font-semibold text-gray-600">{row.label}</th>
                    <td className="py-5 px-6 text-gray-800 font-medium">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4 leading-relaxed">
            * 과도한 빚은 당신에게 큰 불행을 안겨줄 수 있습니다. 중개수수료를 요구하거나 받는 것은 불법입니다. 대출 시 귀하의 신용등급이 하락할 수 있습니다.
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section className="bg-black py-28 px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
          오늘 신청하면<br/><span className="text-[#39ff14]">오늘 입금됩니다</span>
        </h2>
        <p className="text-gray-500 text-lg mb-10">망설이지 마세요. 전문 상담원이 바로 연락드립니다.</p>
        <button
          onClick={scrollToForm}
          className="inline-flex items-center gap-2 px-10 py-5 bg-[#39ff14] text-black font-black text-xl rounded-full shadow-[0_0_40px_rgba(57,255,20,0.4)] hover:shadow-[0_0_60px_rgba(57,255,20,0.6)] hover:bg-[#55ff30] transition-all transform hover:-translate-y-1"
        >
          지금 바로 무료 상담 신청
          <ChevronRight className="w-6 h-6" />
        </button>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="bg-black border-t border-white/10 py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
            <div>
              <p className="text-[#39ff14] font-black text-lg mb-3">에이원캐피탈</p>
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                고객의 신뢰를 바탕으로 성장하는 금융 컨설팅 기업입니다.<br/>투명하고 정직한 절차로 금융 고민을 해결해 드립니다.
              </p>
            </div>
            <div className="text-sm text-gray-600 space-y-1.5">
              <p><span className="text-gray-700 mr-2">상호명</span>(주)에이원대부캐피탈</p>
              <p><span className="text-gray-700 mr-2">대표자</span>주환관</p>
              <p><span className="text-gray-700 mr-2">등록증</span>2016-금감원-0013(대부업)</p>
              <p><span className="text-gray-700 mr-2">소재지</span>서울특별시 강남구 테헤란로 409, 5,6층</p>
              <p>
                <span className="text-gray-700 mr-2">전화</span>
                <a href="tel:010-7632-8750" className="text-[#39ff14] hover:underline">010-7632-8750</a>
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-700">
            <p>© 2025 (주)에이원대부캐피탈. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">이용약관</a>
              <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
