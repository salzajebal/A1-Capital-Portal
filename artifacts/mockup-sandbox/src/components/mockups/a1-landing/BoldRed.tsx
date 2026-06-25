import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, Zap, ShieldCheck } from "lucide-react";

export default function BoldRed() {
  return (
    <div className="min-h-screen w-full bg-[#0c0404] text-white font-['Noto_Sans_KR'] relative overflow-hidden flex flex-col">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, #dc2626 10px, #dc2626 11px)`
        }}
      />

      {/* Navbar */}
      <nav className="relative z-10 w-full bg-black/80 backdrop-blur-md border-b border-red-900/50 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center font-black text-xl tracking-tighter">
              A1
            </div>
            <span className="text-2xl font-black tracking-tight">에이원캐피탈</span>
          </div>
          <Button className="bg-red-600 hover:bg-red-500 text-white font-bold rounded-full px-6 transition-colors">
            지금 신청하기 &rarr;
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Column - Copy */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-red-950/50 border border-red-800/50 rounded-full px-4 py-2 text-red-400 font-bold text-sm">
              <Zap className="w-4 h-4 text-red-500 fill-red-500" />
              <span>⚡ 24시간 접수 중</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              오늘 신청하면<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">오늘 입금</span>
            </h1>
            
            <div className="bg-red-900/20 border-l-4 border-red-600 p-6 rounded-r-lg space-y-4">
              <p className="text-2xl lg:text-3xl font-bold text-red-100 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-red-500" />
                무직자·연체자·저신용자
              </p>
              <p className="text-4xl font-black text-white tracking-tight">
                모두 당일 승인 가능
              </p>
            </div>

            <div className="flex items-center gap-3 text-red-300 font-medium bg-black/40 p-4 rounded-lg inline-flex border border-red-900/30">
              <Clock className="w-5 h-5 animate-pulse text-red-500" />
              <p>오늘 마감까지 남은 시간: <span className="text-white font-bold">신청 가능</span></p>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="relative">
            {/* Glow effect behind card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl blur-lg opacity-30 animate-pulse"></div>
            
            <Card className="relative bg-zinc-900 border-2 border-red-800/50 rounded-xl shadow-2xl shadow-red-900/20">
              <CardHeader className="pb-6 border-b border-zinc-800">
                <CardTitle className="text-2xl font-bold text-center text-white flex items-center justify-center gap-2">
                  <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-sm uppercase tracking-wider font-black">Fast</span>
                  안심 한도조회 및 상담
                </CardTitle>
                <p className="text-zinc-400 text-center text-sm mt-2">
                  신용점수 하락 없이 즉시 한도를 확인하세요.
                </p>
              </CardHeader>
              <CardContent className="pt-6 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-zinc-300 font-medium">성함</Label>
                    <Input id="name" placeholder="홍길동" className="bg-zinc-950 border-zinc-800 focus-visible:ring-red-600 text-white placeholder:text-zinc-600 h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-zinc-300 font-medium">연락처</Label>
                    <Input id="phone" placeholder="010-0000-0000" className="bg-zinc-950 border-zinc-800 focus-visible:ring-red-600 text-white placeholder:text-zinc-600 h-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 font-medium">연령대</Label>
                  <Select>
                    <SelectTrigger className="bg-zinc-950 border-zinc-800 focus:ring-red-600 text-white h-12">
                      <SelectValue placeholder="연령대를 선택해주세요" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                      <SelectItem value="20">20대</SelectItem>
                      <SelectItem value="30">30대</SelectItem>
                      <SelectItem value="40">40대</SelectItem>
                      <SelectItem value="50">50대</SelectItem>
                      <SelectItem value="60">60대 이상</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 font-medium">소득 및 연체 상태</Label>
                  <Select>
                    <SelectTrigger className="bg-zinc-950 border-zinc-800 focus:ring-red-600 text-white h-12">
                      <SelectValue placeholder="현재 상태를 선택해주세요" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                      <SelectItem value="employed">직장 소득 있음</SelectItem>
                      <SelectItem value="delinquent_3m">연체 중 (3개월 이상)</SelectItem>
                      <SelectItem value="delinquent_unknown">연체 중 (연체 여부 미확정)</SelectItem>
                      <SelectItem value="unemployed_past">무직 (3개월 이전 소득 있음)</SelectItem>
                      <SelectItem value="unemployed_none">무직 (소득 없음)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 font-medium">희망 대출 금액</Label>
                  <Select>
                    <SelectTrigger className="bg-zinc-950 border-zinc-800 focus:ring-red-600 text-white h-12">
                      <SelectValue placeholder="필요하신 금액을 선택해주세요" />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                      <SelectItem value="small">100만원 이하 소액 대출</SelectItem>
                      <SelectItem value="large">100만원 이상 대출</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4">
                  <Button className="w-full h-14 bg-red-600 hover:bg-red-500 text-white font-black text-xl uppercase tracking-wide shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]">
                    상담 신청하기 &rarr;
                  </Button>
                  <p className="text-center text-zinc-500 text-xs mt-4 font-medium">
                    본 상담은 신용조회 기록이 남지 않으며 안심하고 이용하실 수 있습니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
