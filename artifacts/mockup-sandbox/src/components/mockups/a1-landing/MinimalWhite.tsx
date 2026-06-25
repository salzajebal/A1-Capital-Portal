import React from "react";
import { Shield, ChevronRight, CheckCircle2, TrendingUp, Clock } from "lucide-react";

export default function MinimalWhite() {
  return (
    <div className="min-h-screen w-full bg-[#fafafa] font-['Noto_Sans_KR'] text-[#1a1a1a] selection:bg-[#b8960c] selection:text-white flex flex-col relative overflow-hidden">
      {/* Navbar */}
      <nav className="w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1a1a1a] flex items-center justify-center rounded-sm">
              <span className="text-[#b8960c] font-['Playfair_Display'] font-bold text-xl leading-none">A</span>
            </div>
            <span className="font-['Playfair_Display'] font-semibold text-xl tracking-wider text-[#1a1a1a]">
              A1 CAPITAL
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-[#1a1a1a] transition-colors">회사소개</a>
            <a href="#" className="hover:text-[#1a1a1a] transition-colors">대출상품</a>
            <a href="#" className="hover:text-[#1a1a1a] transition-colors">고객센터</a>
            <button className="text-[#1a1a1a] font-semibold border-b border-[#1a1a1a] pb-0.5 hover:text-[#b8960c] hover:border-[#b8960c] transition-colors">
              상담 조회하기
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex items-center relative py-12 md:py-0">
        {/* Abstract background accent */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] bg-gradient-to-bl from-gray-100/50 to-transparent rounded-full blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-12 gap-12 lg:gap-20 relative z-10">
          
          {/* Left Column - Typography & Copy */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200 w-max mb-8">
              <Shield className="w-4 h-4 text-gray-500" />
              <span className="text-xs font-medium text-gray-600">금감원 등록 대부업체 에이원캐피탈</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-light leading-[1.15] tracking-tight mb-6 text-[#1a1a1a]">
              <span className="block mb-2 font-['Playfair_Display'] italic text-[#b8960c]">Premium</span>
              빠르고 안전한 <br />
              <span className="font-medium">맞춤 대출</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-500 mb-12 max-w-lg leading-relaxed font-light">
              복잡한 서류 없이, 고객님의 상황에 맞춘 최적의 한도와 금리를 제안합니다. 당신의 다음 스텝을 위한 든든한 파트너.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200/60 max-w-2xl">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-[#b8960c]" />
                  <span className="text-sm text-gray-500">누적 대출액</span>
                </div>
                <div className="font-['Inter'] text-3xl font-light text-[#1a1a1a]">
                  1,000<span className="text-xl text-[#b8960c] font-medium">억+</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-[#b8960c]" />
                  <span className="text-sm text-gray-500">당일 승인율</span>
                </div>
                <div className="font-['Inter'] text-3xl font-light text-[#1a1a1a]">
                  98<span className="text-xl text-[#b8960c] font-medium">%</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-4 h-4 text-[#b8960c]" />
                  <span className="text-sm text-gray-500">평균 소요시간</span>
                </div>
                <div className="font-['Inter'] text-3xl font-light text-[#1a1a1a]">
                  30<span className="text-xl text-[#b8960c] font-medium">분</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="md:col-span-5 relative">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-100 relative z-10">
              <div className="mb-8">
                <h3 className="text-2xl font-medium text-[#1a1a1a] mb-2">간편 한도 조회</h3>
                <p className="text-sm text-gray-500">신용점수에 영향을 주지 않습니다.</p>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">성함</label>
                  <input 
                    type="text" 
                    placeholder="홍길동"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#b8960c]/20 focus:border-[#b8960c] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">연락처</label>
                  <input 
                    type="tel" 
                    placeholder="010-0000-0000"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#1a1a1a] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#b8960c]/20 focus:border-[#b8960c] transition-all font-['Inter']"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">연령대</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#b8960c]/20 focus:border-[#b8960c] transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected>선택해주세요</option>
                    <option value="20">20대</option>
                    <option value="30">30대</option>
                    <option value="40">40대</option>
                    <option value="50">50대</option>
                    <option value="60">60대 이상</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">소득 및 연체 상태</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#b8960c]/20 focus:border-[#b8960c] transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected>상태를 선택해주세요</option>
                    <option value="employed">직장 소득 있음</option>
                    <option value="overdue_3m">연체 중 (3개월 이상)</option>
                    <option value="overdue_unknown">연체 중 (연체 여부 미확정)</option>
                    <option value="unemployed_past">무직 (3개월 이전 소득 있음)</option>
                    <option value="unemployed_none">무직 (소득 없음)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">희망 대출 금액</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#b8960c]/20 focus:border-[#b8960c] transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected>금액을 선택해주세요</option>
                    <option value="small">100만원 이하 소액 대출</option>
                    <option value="large">100만원 이상 대출</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button className="w-full bg-[#b8960c] hover:bg-[#9c7f0a] text-white py-4 rounded-full font-medium text-lg transition-colors flex items-center justify-center gap-2 group shadow-lg shadow-[#b8960c]/20">
                    상담 신청하기
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3" />
                  입력하신 정보는 안전하게 암호화되어 전송됩니다.
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
