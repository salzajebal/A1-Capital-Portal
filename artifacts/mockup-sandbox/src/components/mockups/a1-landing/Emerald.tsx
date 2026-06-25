import React from "react";
import { Building, CheckCircle2, ChevronDown, Menu, Phone, ShieldCheck } from "lucide-react";

export default function Emerald() {
  return (
    <div className="min-h-screen w-full bg-[#050f0a] text-white font-['Noto_Sans_KR'] overflow-hidden relative">
      {/* Decorative Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-20%] left-[20%] w-[800px] h-[800px] bg-emerald-800/20 rounded-full blur-[150px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 bg-black/90 border-b border-emerald-900/50 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
              <Building className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">에이원캐피탈</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-gray-300 hover:text-emerald-400 transition-colors">대출 안내</a>
            <a href="#" className="text-sm font-medium text-gray-300 hover:text-emerald-400 transition-colors">실시간 후기</a>
            <a href="#" className="text-sm font-medium text-gray-300 hover:text-emerald-400 transition-colors">자주 묻는 질문</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 text-emerald-400 font-bold px-4 py-2">
              <Phone className="w-4 h-4" />
              1588-0000
            </button>
            <button className="bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              무료 상담
            </button>
            <button className="md:hidden text-gray-300 p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Trust Signal Strip */}
      <div className="relative z-10 bg-emerald-950/80 border-b border-emerald-900/50 py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite] items-center gap-8 text-emerald-400 font-medium text-sm">
          {[...Array(3)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 무직자 가능</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 당일 승인</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 선입금 없음</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 연체자 가능</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        {/* Headline */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold mb-6">
            <ShieldCheck className="w-4 h-4" />
            정식 등록 대부업체
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            에이원캐피탈 <span className="text-emerald-500">—</span> <br className="md:hidden" />
            <span className="text-emerald-400">당일 승인</span> 대출 전문
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            까다로운 조건 없이, 꼭 필요한 순간에 힘이 되어드립니다.<br className="hidden md:block" />
            간편한 정보 입력으로 내 한도를 지금 바로 확인해보세요.
          </p>
        </div>

        {/* Layout: Split copy around form on large screens */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          
          {/* Left Copy */}
          <div className="hidden lg:flex flex-col gap-8 max-w-xs text-right">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">최대 5,000만원</h3>
              <p className="text-sm text-gray-400">넉넉한 한도로 필요한 자금을 한 번에 해결하세요.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">당일 즉시 송금</h3>
              <p className="text-sm text-gray-400">상담 완료 후 빠르면 1시간 이내 송금 완료.</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="w-full max-w-lg bg-emerald-950/60 backdrop-blur-xl border border-emerald-700/40 rounded-[2rem] p-8 shadow-[0_0_50px_-12px_rgba(16,185,129,0.2)]">
            <h2 className="text-2xl font-bold text-white mb-2 text-center">안심 한도조회</h2>
            <p className="text-emerald-400/80 text-sm text-center mb-8">신용점수 하락 없이 안전하게 조회됩니다</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">성함</label>
                <input 
                  type="text" 
                  placeholder="홍길동"
                  className="w-full bg-[#030a06] border border-emerald-900 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">연락처</label>
                <input 
                  type="tel" 
                  placeholder="010-0000-0000"
                  className="w-full bg-[#030a06] border border-emerald-900 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">연령대</label>
                  <div className="relative">
                    <select className="w-full bg-[#030a06] border border-emerald-900 rounded-xl px-4 py-3.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all">
                      <option value="" disabled selected>선택</option>
                      <option>20대</option>
                      <option>30대</option>
                      <option>40대</option>
                      <option>50대</option>
                      <option>60대 이상</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">희망 대출 금액</label>
                  <div className="relative">
                    <select className="w-full bg-[#030a06] border border-emerald-900 rounded-xl px-4 py-3.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all">
                      <option value="" disabled selected>선택</option>
                      <option>100만원 이하 소액</option>
                      <option>100만원 이상</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">소득 및 연체 상태</label>
                <div className="relative">
                  <select className="w-full bg-[#030a06] border border-emerald-900 rounded-xl px-4 py-3.5 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all">
                    <option value="" disabled selected>현재 상황을 선택해주세요</option>
                    <option>직장 소득 있음</option>
                    <option>연체 중 (3개월 이상)</option>
                    <option>연체 중 (연체 여부 미확정)</option>
                    <option>무직 (3개월 이전 소득 있음)</option>
                    <option>무직 (소득 없음)</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 pointer-events-none" />
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="button"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-lg rounded-xl py-4 transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transform hover:-translate-y-0.5"
                >
                  상담 신청하기
                </button>
              </div>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                * 상담 신청 시 개인정보 취급방침에 동의한 것으로 간주됩니다.
              </p>
            </form>
          </div>

          {/* Right Copy */}
          <div className="hidden lg:flex flex-col gap-8 max-w-xs text-left">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">비대면 무방문</h3>
              <p className="text-sm text-gray-400">지점 방문 없이 스마트폰 하나로 간편하게 신청하세요.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">철저한 비밀보장</h3>
              <p className="text-sm text-gray-400">모든 상담 기록은 100% 암호화되어 안전하게 보호됩니다.</p>
            </div>
          </div>

        </div>
      </main>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
