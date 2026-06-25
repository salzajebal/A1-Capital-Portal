import React from "react";
import { Phone, Shield, Building, Award, Clock, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function NavyBlue() {
  return (
    <div className="min-h-screen w-full bg-[#020617] text-slate-50 font-['Noto_Sans_KR'] selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-['Playfair_Display']">
              에이원<span className="text-blue-500">캐피탈</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Badge variant="outline" className="border-blue-500/30 text-blue-400 bg-blue-500/10 px-3 py-1">
              <Shield className="w-3.5 h-3.5 mr-1.5" />
              금감원 등록 2016-금감원-0013
            </Badge>
            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-5 h-5 text-blue-400" />
              <span className="font-medium">전화상담: <strong className="text-white">010-7632-8750</strong></span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 md:px-6 pt-12 pb-24 lg:pt-20 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Trust Metrics */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-400">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
                당일 심사 및 승인 가능
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white font-['Playfair_Display'] leading-[1.1]">
                신뢰할 수 있는 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">금융 파트너</span>
              </h1>
              <p className="text-xl text-[#cbd5e1] max-w-[500px] leading-relaxed pt-4">
                에이원캐피탈과 함께라면 어렵고 복잡한 대출도 쉽고 빠르게 해결할 수 있습니다. 당신의 내일을 응원합니다.
              </p>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div className="space-y-2">
                <div className="flex items-center text-blue-400 mb-1">
                  <CheckCircle2 className="w-5 h-5 mr-1.5" />
                  <span className="text-sm font-medium text-slate-400">승인율</span>
                </div>
                <div className="text-4xl font-bold text-white tracking-tight border-b-2 border-blue-600 inline-block pb-1">
                  97%
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center text-blue-400 mb-1">
                  <Award className="w-5 h-5 mr-1.5" />
                  <span className="text-sm font-medium text-slate-400">누적 고객</span>
                </div>
                <div className="text-4xl font-bold text-white tracking-tight border-b-2 border-blue-600 inline-block pb-1">
                  8,400+
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center text-blue-400 mb-1">
                  <Clock className="w-5 h-5 mr-1.5" />
                  <span className="text-sm font-medium text-slate-400">평균 소요</span>
                </div>
                <div className="text-4xl font-bold text-white tracking-tight border-b-2 border-blue-600 inline-block pb-1">
                  3분
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 border border-white/5 backdrop-blur-sm mt-4">
              <div className="p-2 bg-blue-500/10 rounded-lg shrink-0">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">안전한 데이터 보호</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  고객님의 모든 정보는 256-bit AES 암호화 기술로 안전하게 보호되며, 상담 목적 외에는 절대 사용되지 않습니다.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Application Form */}
          <div className="lg:col-span-5">
            <Card className="bg-slate-900 border-0 border-l-4 border-l-blue-500 rounded-2xl shadow-2xl shadow-blue-900/20 overflow-hidden">
              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">무료 한도 조회</h3>
                  <p className="text-sm text-slate-400">
                    신용점수 하락 없이 안심하고 한도를 확인하세요.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-300">성함</Label>
                    <Input 
                      id="name" 
                      placeholder="홍길동" 
                      className="bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-500 h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-300">연락처</Label>
                    <Input 
                      id="phone" 
                      placeholder="010-0000-0000" 
                      className="bg-slate-950 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-500 h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-300">연령대</Label>
                    <Select>
                      <SelectTrigger className="bg-slate-950 border-slate-800 text-white h-12">
                        <SelectValue placeholder="연령대를 선택해주세요" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800 text-white">
                        <SelectItem value="20s">20대</SelectItem>
                        <SelectItem value="30s">30대</SelectItem>
                        <SelectItem value="40s">40대</SelectItem>
                        <SelectItem value="50s">50대</SelectItem>
                        <SelectItem value="60s">60대 이상</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-300">소득 및 연체 상태</Label>
                    <Select>
                      <SelectTrigger className="bg-slate-950 border-slate-800 text-white h-12">
                        <SelectValue placeholder="현재 상태를 선택해주세요" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800 text-white">
                        <SelectItem value="employed">직장 소득 있음</SelectItem>
                        <SelectItem value="overdue_3m">연체 중 (3개월 이상)</SelectItem>
                        <SelectItem value="overdue_unknown">연체 중 (연체 여부 미확정)</SelectItem>
                        <SelectItem value="unemployed_past">무직 (3개월 이전 소득 있음)</SelectItem>
                        <SelectItem value="unemployed">무직 (소득 없음)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-300">희망 대출 금액</Label>
                    <Select>
                      <SelectTrigger className="bg-slate-950 border-slate-800 text-white h-12">
                        <SelectValue placeholder="희망 금액을 선택해주세요" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800 text-white">
                        <SelectItem value="under_1m">100만원 이하 소액 대출</SelectItem>
                        <SelectItem value="over_1m">100만원 이상 대출</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    className="w-full h-14 text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-500 hover:to-blue-300 text-white rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/25 border-0 mt-4 group"
                  >
                    상담 신청하기
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <p className="text-xs text-center text-slate-500 mt-4">
                    상담 신청 시 개인정보 수집 및 이용에 동의하는 것으로 간주합니다.
                  </p>
                </div>
              </div>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
