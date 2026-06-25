import { Button } from "@/components/ui/button";
import { ApplicationForm } from "@/components/application-form";
import { ShieldCheck, Clock, ThumbsUp, Users, CheckCircle, TrendingUp, ChevronRight, LockKeyhole, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const scrollToForm = () => {
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Building2 className="w-6 h-6 text-primary" />
          <span className="text-xl font-bold font-serif tracking-widest text-primary">A1 CAPITAL</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-foreground/80 font-medium">
          <a href="#about" className="hover:text-primary transition-colors">회사소개</a>
          <a href="#features" className="hover:text-primary transition-colors">이용안내</a>
          <a href="#products" className="hover:text-primary transition-colors">상품안내</a>
          <Button onClick={scrollToForm} className="bg-primary/10 text-primary hover:bg-primary hover:text-background rounded-full px-6">
            상담 신청
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/10 via-background to-background"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>정식 등록 대부중개업체</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
              당신의 내일을 위한<br/>
              가장 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-200">확실한 선택</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
              고객님의 상황에 맞는 최적의 맞춤 한도와 금리를 제안합니다.<br/>
              방문 없이 당일 승인으로 빠르고 안전하게 진행하세요.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToForm} size="lg" className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 text-background rounded-full">
                비대면 안심 상담신청
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-foreground">8,400+</div>
                <div className="text-sm text-muted-foreground mt-1">누적 승인 건수</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground mt-1">평균 승인률</div>
              </div>
            </div>
          </div>

          <div id="apply-form" className="relative z-20">
            <ApplicationForm />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-white/5">
            <div className="flex flex-col items-center justify-center text-center space-y-3 px-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2">
                <LockKeyhole className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold">100% 비대면</h4>
              <p className="text-sm text-muted-foreground">모든 절차 비대면 진행</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-3 px-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold">당일 승인</h4>
              <p className="text-sm text-muted-foreground">신청 당일 입금 원칙</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-3 px-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold">높은 승인률</h4>
              <p className="text-sm text-muted-foreground">자체 심사로 유연한 대출</p>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-3 px-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold">맞춤 컨설팅</h4>
              <p className="text-sm text-muted-foreground">1:1 전문 상담원 배정</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="features" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">이런 문제가 있으시다면<br/><span className="text-primary">에이원캐피탈</span>이 정답입니다</h2>
            <p className="text-lg text-muted-foreground">시중 은행에서 거절되셨더라도 포기하지 마세요.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "무직자 / 주부", desc: "소득 증빙이 어려워 대출이 막막하신 분" },
              { title: "연체 기록 보유자", desc: "단기 연체 기록으로 인해 거절되시는 분" },
              { title: "저신용자", desc: "신용 점수가 낮아 한도가 안 나오시는 분" },
              { title: "기대출 과다자", desc: "이미 받은 대출이 많아 추가 한도가 필요하신 분" }
            ].map((item, i) => (
              <Card key={i} className="bg-white/[0.03] border-white/10 hover:bg-white/[0.05] transition-colors group">
                <CardContent className="p-8">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="py-24 bg-card/30 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                에이원캐피탈이 약속하는<br/>
                <span className="text-primary">4가지 절대 원칙</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                고객님의 신뢰를 최우선으로 생각하며, 불법 수수료나 무리한 요구를 절대 하지 않습니다.
              </p>
              
              <ul className="space-y-6">
                {[
                  "어떠한 명목으로도 선입금을 요구하지 않습니다.",
                  "모든 과정은 100% 비대면으로 안전하게 진행됩니다.",
                  "고객님의 개인정보는 철저한 보안 시스템으로 보호됩니다.",
                  "심사 승인 후 지체 없이 당일 송금을 원칙으로 합니다."
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-primary text-background flex items-center justify-center text-sm font-bold">
                      {i+1}
                    </div>
                    <span className="text-lg font-medium text-foreground/90">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl opacity-50 rounded-[3rem]"></div>
              <div className="bg-background border border-white/10 rounded-[2rem] p-8 md:p-12 relative z-10 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
                <h3 className="text-2xl font-bold mb-8">투명하고 정직한 진행 절차</h3>
                
                <div className="space-y-8">
                  {[
                    { step: "01", title: "상담 신청", desc: "온라인으로 간편하게 신청서 작성" },
                    { step: "02", title: "전문가 배정", desc: "1:1 맞춤형 대출 상품 컨설팅" },
                    { step: "03", title: "서류 심사", desc: "비대면 서류 제출 및 빠른 자체 심사" },
                    { step: "04", title: "승인 및 송금", desc: "심사 통과 시 즉시 계좌로 입금" }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 relative">
                      {i !== 3 && <div className="absolute left-6 top-10 bottom-[-2rem] w-px bg-white/10"></div>}
                      <div className="w-12 h-12 rounded-full border-2 border-primary/30 bg-background flex items-center justify-center flex-shrink-0 text-primary font-bold z-10 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                        {item.step}
                      </div>
                      <div className="pt-2">
                        <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                        <p className="text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-24 bg-card/10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">고객 후기</h2>
            <p className="text-muted-foreground">에이원캐피탈과 함께한 고객님들의 생생한 후기입니다.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "김OO 고객님", tag: "당일 1,500만원 승인", content: "타사에서 연체 기록 때문에 여러 번 거절당했는데, 이곳에서는 제 상황을 이해해주시고 당일 바로 승인해주셨습니다. 덕분에 급한 불을 껐습니다." },
              { name: "이OO 고객님", tag: "비대면 500만원 승인", content: "직장 생활 때문에 지점 방문이 어려웠는데, 모든 과정이 비대면으로 스마트폰 하나로 끝나서 정말 편리했습니다. 금리도 생각보다 낮게 나왔어요." },
              { name: "박OO 고객님", tag: "프리랜서 1,000만원 승인", content: "소득 증빙이 애매한 프리랜서라서 반신반의하며 신청했습니다. 상담원분이 너무 친절하게 진행을 도와주셔서 마음 편하게 대출을 받을 수 있었습니다." },
              { name: "최OO 고객님", tag: "소액 300만원 당일 입금", content: "급전이 필요해서 아침 일찍 신청했는데 오후에 바로 입금되었습니다. 과정 내내 불필요한 질문 없이 깔끔하게 처리해주셔서 감사드립니다." }
            ].map((review, i) => (
              <Card key={i} className="bg-white/[0.02] border-white/10">
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="flex text-primary mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6">"{review.content}"</p>
                  <div className="mt-auto">
                    <div className="font-bold text-foreground">{review.name}</div>
                    <div className="text-xs text-primary mt-1">{review.tag}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details Section */}
      <section id="products" className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">대출 상품 안내</h2>
            <p className="text-muted-foreground">고객님의 상황에 맞춘 최적의 조건을 확인하세요.</p>
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
            <table className="w-full text-left border-collapse">
              <tbody>
                <tr className="border-b border-white/10">
                  <th className="py-6 px-8 bg-white/[0.02] w-1/3 text-primary font-medium">대출 한도</th>
                  <td className="py-6 px-8 text-foreground/90 font-medium">최소 100만원 ~ 최대 1억원 (개인 신용도에 따라 차등 적용)</td>
                </tr>
                <tr className="border-b border-white/10">
                  <th className="py-6 px-8 bg-white/[0.02] text-primary font-medium">대출 금리</th>
                  <td className="py-6 px-8 text-foreground/90 font-medium">연 4.95% ~ 연 20% 이내 (법정 최고금리 준수)</td>
                </tr>
                <tr className="border-b border-white/10">
                  <th className="py-6 px-8 bg-white/[0.02] text-primary font-medium">대출 기간</th>
                  <td className="py-6 px-8 text-foreground/90 font-medium">12개월 ~ 최대 60개월</td>
                </tr>
                <tr className="border-b border-white/10">
                  <th className="py-6 px-8 bg-white/[0.02] text-primary font-medium">상환 방법</th>
                  <td className="py-6 px-8 text-foreground/90 font-medium">원리금균등분할상환, 만기일시상환 등 선택 가능</td>
                </tr>
                <tr>
                  <th className="py-6 px-8 bg-white/[0.02] text-primary font-medium">수수료</th>
                  <td className="py-6 px-8 text-foreground/90 font-medium">취급수수료 및 중도상환수수료 없음</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 text-xs text-muted-foreground leading-relaxed p-4 bg-white/[0.02] rounded-lg border border-white/5">
            * 대출상품 이용 시 귀하의 신용등급이 하락할 수 있습니다.<br/>
            * 신용등급 하락으로 금융거래가 제약될 수 있습니다.<br/>
            * 과도한 빚은 당신에게 큰 불행을 안겨줄 수 있습니다.<br/>
            * 중개수수료를 요구하거나 받는 것은 불법입니다.
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            오늘 신청하면<br/><span className="text-primary">오늘 입금됩니다</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            망설이지 마세요. 전문 상담원이 고객님의 상황을 정확히 분석하고<br/>가장 유리한 상품을 찾아드립니다.
          </p>
          <Button onClick={scrollToForm} size="lg" className="h-16 px-10 text-xl font-bold bg-primary hover:bg-primary/90 text-background rounded-full shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all transform hover:-translate-y-1">
            지금 바로 한도 조회하기
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-background pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="w-6 h-6 text-primary" />
                <span className="text-2xl font-bold font-serif tracking-widest text-primary">A1 CAPITAL</span>
              </div>
              <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
                고객의 신뢰를 바탕으로 성장하는 프리미엄 금융 컨설팅 기업입니다.<br/>
                투명하고 정직한 절차로 고객님의 금융 고민을 해결해 드립니다.
              </p>
            </div>
            <div className="text-sm text-muted-foreground/70 space-y-1.5 leading-relaxed">
              <p><span className="text-muted-foreground/40 mr-2">상호명</span>(주)에이원대부캐피탈</p>
              <p><span className="text-muted-foreground/40 mr-2">대표자</span>주환관</p>
              <p><span className="text-muted-foreground/40 mr-2">법인등록번호</span>110111-2546137</p>
              <p><span className="text-muted-foreground/40 mr-2">소재지</span>서울특별시 강남구 테헤란로 409, 5,6층 (삼성동, 동신빌딩)</p>
              <p><span className="text-muted-foreground/40 mr-2">등록증 번호</span>2016-금감원-0013(대부업)</p>
              <p><span className="text-muted-foreground/40 mr-2">전화번호</span>
                <a href="tel:010-7632-8750" className="text-primary hover:underline">010-7632-8750</a>
              </p>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 mb-6 text-[11px] text-muted-foreground/40 leading-relaxed space-y-1.5">
            <p>금리 연 20% 이내 (연체이자를 포함 연 20% 이내)(단, 2021.7.7부터 체결·갱신·연장되는 계약에 한함), 최고수수료 없음, 중도상환 수수료 없음, 추가비용 없음.</p>
            <p>상환기간 : 12개월 ~ 60개월 / 총 대출 비용 예시 : 100만원을 12개월 기간 동안 최대 금리 연 20% 적용하여 원리금균등상환방법으로 이용하는 경우 총 상환금액 1,111,614원 (단, 대출상품 및 상환방법 등 대출계약 내용에 따라 달라질 수 있습니다). 채무의 조기상환수수료 등 조기상환조건 없음.</p>
            <p>과도한 빚은 당신에게 큰 불행을 안겨줄 수 있습니다. 중개수수료를 요구하거나 받는 것은 불법입니다. 대출 시 귀하의 신용등급이 하락할 수 있습니다.</p>
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground/50">
            <p>© 2025 (주)에이원대부캐피탈. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">이용약관</a>
              <a href="#" className="hover:text-primary transition-colors">개인정보처리방침</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
