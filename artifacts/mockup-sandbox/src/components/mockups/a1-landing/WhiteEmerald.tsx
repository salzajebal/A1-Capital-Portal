import React from "react";
import { Building, CheckCircle2, ChevronRight, Clock, LockKeyhole, Phone, Shield, ShieldCheck, TrendingUp, Users } from "lucide-react";

export default function WhiteEmerald() {
  return (
    <div className="min-h-screen w-full bg-white font-['Noto_Sans_KR'] text-[#111] overflow-hidden relative">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-[0_0_12px_rgba(16,185,129,0.4)]">
              <Building className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#111]">에이원캐피탈</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-emerald-600 transition-colors">회사소개</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">이용안내</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">상품안내</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-1.5 text-emerald-600 font-semibold text-sm">
              <Phone className="w-4 h-4" />010-7632-8750
            </button>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full font-bold text-sm transition-all shadow-[0_4px_14px_rgba(16,185,129,0.35)]">
              무료 상담
            </button>
          </div>
        </div>
      </nav>

      {/* Trust Strip */}
      <div className="bg-emerald-500 py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_22s_linear_infinite] items-center gap-10 text-white font-semibold text-sm">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="flex items-center gap-10 shrink-0">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 무직자 가능</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 당일 승인</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 선입금 없음</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 연체자 가능</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        {/* Soft emerald blob */}
        <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-bl from-emerald-50 to-white pointer-events-none" />
        <div className="absolute top-[-40px] right-[-80px] w-[500px] h-[500px] bg-emerald-100/60 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-12 gap-12 items-center">
          {/* Left copy */}
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold mb-6">
              <ShieldCheck className="w-3.5 h-3.5" />
              정식 등록 대부중개업체
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111] leading-tight mb-5">
              에이원캐피탈<br/>
              <span className="text-emerald-500">당일 승인</span><br/>
              대출 전문
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
              까다로운 조건 없이, 꼭 필요한 순간에 힘이 되어드립니다.<br/>
              간편한 정보 입력으로 내 한도를 지금 바로 확인해보세요.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              {[
                { icon: <CheckCircle2 className="w-4 h-4" />, label: "누적 승인", val: "8,400+", unit: "" },
                { icon: <TrendingUp className="w-4 h-4" />, label: "평균 승인률", val: "95", unit: "%" },
                { icon: <Clock className="w-4 h-4" />, label: "평균 진행", val: "당일", unit: " 입금" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="flex items-center gap-1.5 text-emerald-500 text-xs font-medium mb-1">{s.icon}{s.label}</div>
                  <p className="text-2xl font-bold text-[#111]">{s.val}<span className="text-emerald-500 text-base">{s.unit}</span></p>
                </div>
              ))}
            </div>
          </div>

          {/* Right form card */}
          <div className="md:col-span-6">
            <div className="bg-white rounded-3xl shadow-[0_8px_50px_rgba(16,185,129,0.12)] border border-emerald-100 p-8">
              {/* Card header bar */}
              <div className="w-full h-1.5 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mb-7" />
              <h2 className="text-2xl font-bold text-[#111] mb-1">안심 한도조회</h2>
              <p className="text-sm text-gray-400 mb-6">신용점수 하락 없이 안전하게 조회됩니다</p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">성함</label>
                  <input type="text" placeholder="홍길동"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#111] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">연락처</label>
                    <input type="tel" placeholder="010-0000-0000"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#111] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">통신사</label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#111] focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all appearance-none text-sm">
                      <option value="" disabled>선택</option>
                      <option>SKT</option><option>KT</option><option>LGU+</option>
                      <option>알뜰폰(SKT)</option><option>알뜰폰(KT)</option><option>알뜰폰(LGU+)</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">연령대</label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#111] focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all appearance-none text-sm">
                      <option value="" disabled>선택</option>
                      <option>20대</option><option>30대</option><option>40대</option><option>50대</option><option>60대 이상</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">희망 대출 금액</label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#111] focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all appearance-none text-sm">
                      <option value="" disabled>선택</option>
                      <option>500만원 이하</option><option>500만원 이상</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">소득 및 연체 상태</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#111] focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all appearance-none text-sm">
                    <option value="" disabled>현재 상황을 선택해주세요</option>
                    <option>직장 소득 있음</option>
                    <option>연체 중 (3개월 이상)</option>
                    <option>연체 중 (연체 여부 미확정)</option>
                    <option>무직 (3개월 이전 소득 있음)</option>
                    <option>무직 (소득 없음)</option>
                  </select>
                </div>

                {/* O/X toggles */}
                <div className="grid grid-cols-3 gap-2">
                  {["기초/의료수급자", "사대보험", "장애인 등록"].map((lbl) => (
                    <div key={lbl} className="space-y-1.5">
                      <p className="text-xs font-semibold text-gray-600">{lbl}</p>
                      <div className="flex gap-1">
                        {["O","X"].map((v) => (
                          <button key={v} type="button"
                            className="flex-1 h-9 rounded-lg border border-gray-200 bg-gray-50 text-sm font-bold text-gray-400 hover:border-emerald-400 hover:text-emerald-600 transition-all">
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button type="button"
                  className="w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base shadow-[0_4px_20px_rgba(16,185,129,0.35)] hover:shadow-[0_6px_28px_rgba(16,185,129,0.5)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  상담 신청하기
                  <ChevronRight className="w-5 h-5" />
                </button>
                <p className="text-xs text-center text-gray-400 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3" /> 입력하신 정보는 안전하게 암호화되어 전송됩니다.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar — dark emerald */}
      <section className="bg-emerald-600 text-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-white/20">
            {[
              { icon: <LockKeyhole className="w-5 h-5" />, title: "100% 비대면", desc: "스마트폰 하나로 완결" },
              { icon: <Clock className="w-5 h-5" />, title: "당일 승인", desc: "신청 당일 입금 원칙" },
              { icon: <TrendingUp className="w-5 h-5" />, title: "높은 승인률", desc: "자체 심사로 유연 대출" },
              { icon: <Users className="w-5 h-5" />, title: "맞춤 컨설팅", desc: "1:1 전문 상담원 배정" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center px-4 space-y-2">
                <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center mb-1">{item.icon}</div>
                <h4 className="font-bold">{item.title}</h4>
                <p className="text-emerald-100 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem cards — light bg */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#111] mb-4">
              이런 분들을 위해 <span className="text-emerald-500">에이원캐피탈</span>이 있습니다
            </h2>
            <p className="text-gray-500">시중 은행에서 거절되셨더라도 포기하지 마세요.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "무직자 / 주부", desc: "소득 증빙이 어려워 대출이 막막하신 분" },
              { title: "연체 기록 보유자", desc: "단기 연체 기록으로 인해 거절되시는 분" },
              { title: "저신용자", desc: "신용 점수가 낮아 한도가 안 나오시는 분" },
              { title: "기대출 과다자", desc: "추가 한도가 필요하신 분" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all group">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-5 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner — dark emerald */}
      <section className="bg-[#050f0a] py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.12)_0%,_transparent_60%)]" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5">
            오늘 신청하면<br/><span className="text-emerald-400">오늘 입금됩니다</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">전문 상담원이 고객님의 상황을 분석하고 가장 유리한 상품을 찾아드립니다.</p>
          <button className="inline-flex items-center gap-2 px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-lg rounded-full shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.6)] transition-all">
            지금 바로 한도 조회하기 <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
