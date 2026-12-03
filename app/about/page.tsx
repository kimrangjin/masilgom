import { Metadata } from 'next'
import Image from 'next/image'
import ProcessFlow from '@/components/ProcessFlow'
import FAQ from '@/components/FAQ'

export const metadata: Metadata = {
  title: '마실곰 소개 | 마실곰',
  description: '공동구매는 믿고 소개할 수 있어야 시작됩니다. 마실곰 소개와 공구 진행 절차를 확인하세요.',
}

export default function AboutPage() {
  return (
    <div>
      {/* 소개 헤더 */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-14">
            {/* 로고 */}
            <div className="flex-shrink-0">
              <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-3xl overflow-hidden shadow-sm">
                <Image src="/masilgom-logo.jpg" alt="마실곰" fill sizes="(max-width: 768px) 160px, 208px" className="object-cover" />
              </div>
            </div>
            {/* 제목 + 본문 */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{color:'#e8a33d'}}>ABOUT MASILGOM</p>
              <h1 className="text-3xl md:text-4xl mb-5" style={{color:'#183328'}}>마실곰 소개</h1>
              <p className="text-base leading-loose" style={{color:'#4d5f55', wordBreak:'keep-all'}}>
                성공적인 공동구매는 검증된 상품과 투명한 소통에서 시작됩니다.<br />
                공동구매 전문 벤더 마실곰은 엄선된 상품과 합리적인 공급가를 한곳에 모아, 공구 판매에만 집중할 수 있는 최적의 환경을 제공하겠습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 진행 절차 */}
      <ProcessFlow />

      {/* FAQ */}
      <section className="py-16 pb-24 bg-white">
        <div className="container-main max-w-2xl mx-auto">
          <p className="text-sm font-bold tracking-widest uppercase mb-3 text-center" style={{color:'#e8a33d'}}>FAQ</p>
          <h2 className="text-3xl md:text-4xl text-center mb-10" style={{color:'#183328'}}>자주 묻는 질문</h2>
          <FAQ />
        </div>
      </section>
    </div>
  )
}
