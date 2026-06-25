import React from "react";
import { Shield, CheckCircle2, TrendingUp, Clock, ChevronDown } from "lucide-react";

export default function DarkGold() {
  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white font-['Noto_Sans_KR'] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#c9a84c] rounded-full blur-[150px] opacity-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#7c6f3e] rounded-full blur-[120px] opacity-10 pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>

      {/* Navbar */}
      <nav className="relative z-10 w-full px-6 py-5 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-[#c9a84c] to-[#7c6f3e] flex items-center justify-center font-bold text-black text-lg">
            A1
          </div>
          <span className="text-xl font-bold tracking-tight text-[#c9a84c]">에이원캐피탈</span>
        </div>
        <button className="px-6 py-2 rounded-full border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors text-sm font-medium">
          빠른 상담
        </button>
      </nav>
      {/* Shimmer line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent"></div>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-80px)]">
        
        {/* Left Column: Copy & Trust */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/10 text-[#c9a84c] text-sm font-medium">
              <Shield className="w-4 h-4" />
              정식 등록 대부중개업체
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-[1.2] tracking-tight text-white">
              당신의 내일을 위한 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#7c6f3e]">가장 확실한 선택</span>
            </h1>
            
            <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
              에이원캐피탈은 고객님의 상황에 맞는 최적의 금융 솔루션을 제공합니다. 신뢰할 수 있는 파트너와 함께 더 나은 미래를 계획하세요.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#c9a84c]">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold">누적 승인</span>
              </div>
              <p className="text-3xl font-bold">8,400<span className="text-[#c9a84c]">+</span></p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#c9a84c]">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold">평균 승인률</span>
              </div>
              <p className="text-3xl font-bold">95<span className="text-[#c9a84c]">%</span></p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#c9a84c]">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">빠른 진행</span>
              </div>
              <p className="text-3xl font-bold text-white">당일 입금</p>
            </div>
          </div>
        </div>

        {/* Right Column: Form Card */}
        <div className="lg:col-span-5 relative">
          {/* Subtle glow behind form */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#c9a84c]/20 to-transparent blur-3xl -z-10 rounded-[2rem]"></div>
          
          <div className="bg-black/40 border border-yellow-900/30 backdrop-blur-xl rounded-2xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#c9a84c] to-[#7c6f3e]"></div>
            
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">무료 안심 한도조회</h2>
              <p className="text-sm text-gray-400">신용점수에 영향을 주지 않습니다.</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-300">성함</label>
                <input 
                  type="text" 
                  placeholder="홍길동"
                  className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-300">연락처</label>
                <input 
                  type="tel" 
                  placeholder="010-0000-0000"
                  className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all"
                />
              </div>

              <div className="space-y-1.5 relative">
                <label className="block text-sm font-medium text-gray-300">연령대</label>
                <div className="relative">
                  <select className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 text-white appearance-none focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all cursor-pointer">
                    <option value="" disabled selected hidden className="bg-[#1a1a1a] text-gray-400">선택해주세요</option>
                    <option value="20" className="bg-[#1a1a1a]">20대</option>
                    <option value="30" className="bg-[#1a1a1a]">30대</option>
                    <option value="40" className="bg-[#1a1a1a]">40대</option>
                    <option value="50" className="bg-[#1a1a1a]">50대</option>
                    <option value="60" className="bg-[#1a1a1a]">60대 이상</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5 relative">
                <label className="block text-sm font-medium text-gray-300">소득 및 연체 상태</label>
                <div className="relative">
                  <select className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 text-white appearance-none focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all cursor-pointer">
                    <option value="" disabled selected hidden className="bg-[#1a1a1a] text-gray-400">선택해주세요</option>
                    <option value="job" className="bg-[#1a1a1a]">직장 소득 있음</option>
                    <option value="delay3" className="bg-[#1a1a1a]">연체 중 (3개월 이상)</option>
                    <option value="delay_unknown" className="bg-[#1a1a1a]">연체 중 (연체 여부 미확정)</option>
                    <option value="nojob_prev" className="bg-[#1a1a1a]">무직 (3개월 이전 소득 있음)</option>
                    <option value="nojob" className="bg-[#1a1a1a]">무직 (소득 없음)</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5 relative">
                <label className="block text-sm font-medium text-gray-300">희망 대출 금액</label>
                <div className="relative">
                  <select className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-4 text-white appearance-none focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-all cursor-pointer">
                    <option value="" disabled selected hidden className="bg-[#1a1a1a] text-gray-400">선택해주세요</option>
                    <option value="small" className="bg-[#1a1a1a]">100만원 이하 소액 대출</option>
                    <option value="large" className="bg-[#1a1a1a]">100만원 이상 대출</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="pt-2">
                <button 
                  className="w-full h-14 rounded-lg bg-gradient-to-r from-[#c9a84c] to-[#7c6f3e] hover:from-[#d4b55c] hover:to-[#8c7e47] text-black font-bold text-lg shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  상담 신청하기
                </button>
              </div>
              
              <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" />
                입력하신 정보는 안전하게 암호화되어 전송됩니다.
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
