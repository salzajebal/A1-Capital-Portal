import { ApplicationForm } from "@/components/application-form";
import { ShieldCheck, Clock, Users, CheckCircle, TrendingUp, ChevronRight, LockKeyhole, Building2, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#c9a84c]/30 relative overflow-x-hidden">

      {/* Global ambient orbs */}
      <div className="fixed top-0 right-0 w-[900px] h-[900px] bg-[#c9a84c] rounded-full blur-[200px] opacity-[0.07] pointer-events-none translate-x-1/3 -translate-y-1/3 z-0"></div>
      <div className="fixed bottom-0 left-0 w-[700px] h-[700px] bg-[#7c6f3e] rounded-full blur-[160px] opacity-[0.07] pointer-events-none -translate-x-1/3 translate-y-1/3 z-0"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-xl py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#7c6f3e] flex items-center justify-center font-black text-black text-base tracking-tight shadow-[0_0_12px_rgba(201,168,76,0.4)]">
            A1
          </div>
          <span className="text-xl font-bold tracking-tight text-[#c9a84c]">에이원캐피탈</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/70 font-medium">
          <a href="#about" className="hover:text-[#c9a84c] transition-colors">회사소개</a>
          <a href="#features" className="hover:text-[#c9a84c] transition-colors">이용안내</a>
          <a href="#products" className="hover:text-[#c9a84c] transition-colors">상품안내</a>
          <button
            onClick={scrollToForm}
            className="px-6 py-2 rounded-full border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors text-sm font-medium"
          >
            상담 신청
          </button>
        </div>
      </nav>
      {/* Gold shimmer line */}
      <div className="fixed top-[65px] left-0 right-0 z-50 h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative pt-36 pb-24 md:pt-48 md:pb-32 z-10">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">

          {/* Left — 7 cols */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/10 text-[#c9a84c] text-sm font-medium">
                <ShieldCheck className="w-4 h-4" />
                정식 등록 대부중개업체
              </div>

              <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-white">
                당신의 내일을 위한<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#e8c96a]">가장 확실한 선택</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg">
                고객님의 상황에 맞는 최적의 맞춤 한도와 금리를 제안합니다.<br/>
                방문 없이 당일 승인으로 빠르고 안전하게 진행하세요.
              </p>

              <div>
                <button
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 h-14 px-8 text-lg font-bold bg-gradient-to-r from-[#c9a84c] to-[#7c6f3e] hover:from-[#d4b55c] hover:to-[#8c7e47] text-black rounded-full shadow-[0_0_24px_rgba(201,168,76,0.35)] hover:shadow-[0_0_36px_rgba(201,168,76,0.55)] transition-all transform hover:-translate-y-0.5"
                >
                  비대면 안심 상담신청
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#c9a84c]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-sm font-semibold">누적 승인</span>
                </div>
                <p className="text-3xl font-bold text-white">8,400<span className="text-[#c9a84c]">+</span></p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#c9a84c]">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm font-semibold">평균 승인률</span>
                </div>
                <p className="text-3xl font-bold text-white">95<span className="text-[#c9a84c]">%</span></p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#c9a84c]">
                  <Clock className="w-5 h-5" />
                  <span className="text-sm font-semibold">빠른 진행</span>
                </div>
                <p className="text-2xl font-bold text-white">당일 입금</p>
              </div>
            </div>
          </div>

          {/* Right — 5 cols: Form */}
          <div id="apply-form" className="lg:col-span-5 relative z-20">
            <ApplicationForm />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 border-y border-white/5 bg-white/[0.015]">
        <div className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-white/5">
            {[
              { icon: <LockKeyhole className="w-6 h-6" />, title: "100% 비대면", desc: "모든 절차 비대면 진행" },
              { icon: <Clock className="w-6 h-6" />, title: "당일 승인", desc: "신청 당일 입금 원칙" },
              { icon: <TrendingUp className="w-6 h-6" />, title: "높은 승인률", desc: "자체 심사로 유연한 대출" },
              { icon: <Users className="w-6 h-6" />, title: "맞춤 컨설팅", desc: "1:1 전문 상담원 배정" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-3 px-4">
                <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-2xl flex items-center justify-center text-[#c9a84c] mb-2">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="features" className="relative z-10 py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              이런 문제가 있으시다면<br/>
              <span className="text-[#c9a84c]">에이원캐피탈</span>이 정답입니다
            </h2>
            <p className="text-lg text-gray-500">시중 은행에서 거절되셨더라도 포기하지 마세요.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "무직자 / 주부", desc: "소득 증빙이 어려워 대출이 막막하신 분" },
              { title: "연체 기록 보유자", desc: "단기 연체 기록으로 인해 거절되시는 분" },
              { title: "저신용자", desc: "신용 점수가 낮아 한도가 안 나오시는 분" },
              { title: "기대출 과다자", desc: "이미 받은 대출이 많아 추가 한도가 필요하신 분" },
            ].map((item, i) => (
              <Card key={i} className="bg-white/[0.02] border-yellow-900/20 hover:border-[#c9a84c]/40 hover:bg-white/[0.04] transition-all group">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-full bg-[#c9a84c]/10 text-[#c9a84c] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section id="about" className="relative z-10 py-24 border-y border-white/5 bg-white/[0.01]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,168,76,0.06)_0%,_transparent_70%)] pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight text-white">
                에이원캐피탈이 약속하는<br/>
                <span className="text-[#c9a84c]">4가지 절대 원칙</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                고객님의 신뢰를 최우선으로 생각하며, 불법 수수료나 무리한 요구를 절대 하지 않습니다.
              </p>
              <ul className="space-y-6">
                {[
                  "어떠한 명목으로도 선입금을 요구하지 않습니다.",
                  "모든 과정은 100% 비대면으로 안전하게 진행됩니다.",
                  "고객님의 개인정보는 철저한 보안 시스템으로 보호됩니다.",
                  "심사 승인 후 지체 없이 당일 송금을 원칙으로 합니다.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#7c6f3e] text-black flex items-center justify-center text-sm font-black shadow-[0_0_10px_rgba(201,168,76,0.3)]">
                      {i + 1}
                    </div>
                    <span className="text-lg font-medium text-white/90">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#c9a84c]/15 to-[#7c6f3e]/10 blur-3xl opacity-60 rounded-[3rem]"></div>
              <div className="bg-black/60 border border-yellow-900/30 rounded-[2rem] p-8 md:p-12 relative z-10 overflow-hidden shadow-2xl backdrop-blur-sm">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#c9a84c] to-[#7c6f3e]"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#c9a84c]/5 rounded-full blur-[80px]"></div>
                <h3 className="text-2xl font-bold mb-8 text-white">투명하고 정직한 진행 절차</h3>
                <div className="space-y-8">
                  {[
                    { step: "01", title: "상담 신청", desc: "온라인으로 간편하게 신청서 작성" },
                    { step: "02", title: "전문가 배정", desc: "1:1 맞춤형 대출 상품 컨설팅" },
                    { step: "03", title: "서류 심사", desc: "비대면 서류 제출 및 빠른 자체 심사" },
                    { step: "04", title: "승인 및 송금", desc: "심사 통과 시 즉시 계좌로 입금" },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 relative">
                      {i !== 3 && <div className="absolute left-6 top-10 bottom-[-2rem] w-px bg-white/10"></div>}
                      <div className="w-12 h-12 rounded-full border-2 border-[#c9a84c]/40 bg-black/40 flex items-center justify-center flex-shrink-0 text-[#c9a84c] font-bold z-10 shadow-[0_0_12px_rgba(201,168,76,0.2)]">
                        {item.step}
                      </div>
                      <div className="pt-2">
                        <h4 className="text-lg font-bold mb-1 text-white">{item.title}</h4>
                        <p className="text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="relative z-10 py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">고객 후기</h2>
            <p className="text-gray-500">에이원캐피탈과 함께한 고객님들의 생생한 후기입니다.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "김OO 고객님", tag: "당일 1,500만원 승인", content: "타사에서 연체 기록 때문에 여러 번 거절당했는데, 이곳에서는 제 상황을 이해해주시고 당일 바로 승인해주셨습니다. 덕분에 급한 불을 껐습니다." },
              { name: "이OO 고객님", tag: "비대면 500만원 승인", content: "직장 생활 때문에 지점 방문이 어려웠는데, 모든 과정이 비대면으로 스마트폰 하나로 끝나서 정말 편리했습니다. 금리도 생각보다 낮게 나왔어요." },
              { name: "박OO 고객님", tag: "프리랜서 1,000만원 승인", content: "소득 증빙이 애매한 프리랜서라서 반신반의하며 신청했습니다. 상담원분이 너무 친절하게 진행을 도와주셔서 마음 편하게 대출을 받을 수 있었습니다." },
              { name: "최OO 고객님", tag: "소액 300만원 당일 입금", content: "급전이 필요해서 아침 일찍 신청했는데 오후에 바로 입금되었습니다. 과정 내내 불필요한 질문 없이 깔끔하게 처리해주셔서 감사드립니다." },
            ].map((review, i) => (
              <Card key={i} className="bg-black/30 border-yellow-900/20 hover:border-[#c9a84c]/30 transition-colors backdrop-blur-sm">
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="flex text-[#c9a84c] mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow mb-6">"{review.content}"</p>
                  <div className="mt-auto">
                    <div className="font-bold text-white">{review.name}</div>
                    <div className="text-xs text-[#c9a84c] mt-1">{review.tag}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section id="products" className="relative z-10 py-24 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">대출 상품 안내</h2>
            <p className="text-gray-500">고객님의 상황에 맞춘 최적의 조건을 확인하세요.</p>
          </div>

          <div className="bg-black/40 border border-yellow-900/25 rounded-2xl overflow-hidden backdrop-blur-sm">
            <table className="w-full text-left border-collapse">
              <tbody>
                {[
                  { label: "대출 한도", value: "최소 100만원 ~ 최대 1억원 (개인 신용도에 따라 차등 적용)" },
                  { label: "대출 금리", value: "연 4.95% ~ 연 20% 이내 (법정 최고금리 준수)" },
                  { label: "대출 기간", value: "12개월 ~ 최대 60개월" },
                  { label: "상환 방법", value: "원리금균등분할상환, 만기일시상환 등 선택 가능" },
                  { label: "수수료", value: "취급수수료 및 중도상환수수료 없음" },
                ].map((row, i, arr) => (
                  <tr key={i} className={i !== arr.length - 1 ? "border-b border-yellow-900/15" : ""}>
                    <th className="py-6 px-8 bg-[#c9a84c]/5 w-1/3 text-[#c9a84c] font-medium text-sm">{row.label}</th>
                    <td className="py-6 px-8 text-white/85 font-medium text-sm">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 text-xs text-gray-600 leading-relaxed p-4 bg-white/[0.01] rounded-lg border border-white/5">
            * 대출상품 이용 시 귀하의 신용등급이 하락할 수 있습니다.<br/>
            * 신용등급 하락으로 금융거래가 제약될 수 있습니다.<br/>
            * 과도한 빚은 당신에게 큰 불행을 안겨줄 수 있습니다.<br/>
            * 중개수수료를 요구하거나 받는 것은 불법입니다.
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,168,76,0.12)_0%,_transparent_60%)]"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            오늘 신청하면<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#e8c96a]">오늘 입금됩니다</span>
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            망설이지 마세요. 전문 상담원이 고객님의 상황을 정확히 분석하고<br/>가장 유리한 상품을 찾아드립니다.
          </p>
          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 h-16 px-10 text-xl font-bold bg-gradient-to-r from-[#c9a84c] to-[#7c6f3e] hover:from-[#d4b55c] hover:to-[#8c7e47] text-black rounded-full shadow-[0_0_40px_rgba(201,168,76,0.4)] hover:shadow-[0_0_60px_rgba(201,168,76,0.6)] transition-all transform hover:-translate-y-1"
          >
            지금 바로 한도 조회하기
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-yellow-900/20 bg-black/60 pt-16 pb-8 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#7c6f3e] flex items-center justify-center font-black text-black text-sm">
                  A1
                </div>
                <span className="text-xl font-bold tracking-tight text-[#c9a84c]">에이원캐피탈</span>
              </div>
              <p className="text-gray-500 text-sm max-w-md leading-relaxed">
                고객의 신뢰를 바탕으로 성장하는 프리미엄 금융 컨설팅 기업입니다.<br/>
                투명하고 정직한 절차로 고객님의 금융 고민을 해결해 드립니다.
              </p>
            </div>
            <div className="text-sm text-gray-500 space-y-1.5 leading-relaxed">
              <p><span className="text-gray-700 mr-2">상호명</span>(주)에이원대부캐피탈</p>
              <p><span className="text-gray-700 mr-2">대표자</span>주환관</p>
              <p><span className="text-gray-700 mr-2">법인등록번호</span>110111-2546137</p>
              <p><span className="text-gray-700 mr-2">소재지</span>서울특별시 강남구 테헤란로 409, 5,6층 (삼성동, 동신빌딩)</p>
              <p><span className="text-gray-700 mr-2">등록증 번호</span>2016-금감원-0013(대부업)</p>
              <p>
                <span className="text-gray-700 mr-2">전화번호</span>
                <a href="tel:010-7632-8750" className="text-[#c9a84c] hover:underline">010-7632-8750</a>
              </p>
            </div>
          </div>

          <div className="border-t border-yellow-900/15 pt-8 mb-6 text-[11px] text-gray-700 leading-relaxed space-y-1.5">
            <p>금리 연 20% 이내 (연체이자를 포함 연 20% 이내)(단, 2021.7.7부터 체결·갱신·연장되는 계약에 한함), 최고수수료 없음, 중도상환 수수료 없음, 추가비용 없음.</p>
            <p>상환기간 : 12개월 ~ 60개월 / 총 대출 비용 예시 : 100만원을 12개월 기간 동안 최대 금리 연 20% 적용하여 원리금균등상환방법으로 이용하는 경우 총 상환금액 1,111,614원 (단, 대출상품 및 상환방법 등 대출계약 내용에 따라 달라질 수 있습니다). 채무의 조기상환수수료 등 조기상환조건 없음.</p>
            <p>과도한 빚은 당신에게 큰 불행을 안겨줄 수 있습니다. 중개수수료를 요구하거나 받는 것은 불법입니다. 대출 시 귀하의 신용등급이 하락할 수 있습니다.</p>
          </div>

          <div className="border-t border-yellow-900/15 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-700">
            <p>© 2025 (주)에이원대부캐피탈. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#c9a84c] transition-colors">이용약관</a>
              <a href="#" className="hover:text-[#c9a84c] transition-colors">개인정보처리방침</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
