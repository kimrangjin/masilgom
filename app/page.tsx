import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import Image from 'next/image'
import ProductSection from '@/components/ProductSection'
import RequestForm from '@/components/RequestForm'
import FAQ from '@/components/FAQ'

export const revalidate = 0

export default async function Home() {
  const supabase = createClient()
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || '#'

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .not('status', 'in', '("closed","dropped")')
    .order('vote_count', { ascending: false })

  const products: Product[] = (data as Product[]) || []

  return (
    <div>
      {/* ━━━━━━ 히어로 ━━━━━━ */}
      <section style={{background:'#183328'}} className="overflow-hidden">
        <div className="container-main">
          <div className="flex flex-col md:flex-row items-stretch">
            {/* 왼쪽: 텍스트 + 버튼 */}
            <div className="flex-1 py-10 md:py-12 md:pr-10 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{color:'#e8a33d'}}>
                MASILGOM MARKET · 수요 기반 공동구매
              </p>
              <h1 className="text-4xl md:text-5xl leading-tight mb-4 text-white">
                갖고 싶은 상품에 투표하세요,<br />
                마실곰의 <span style={{color:'#f2b866'}}>꿀템</span>으로 만나요.
              </h1>
              <p className="text-sm md:text-base leading-relaxed mb-7" style={{color:'#8aad9d'}}>
                원하는 상품에 한 표를 눌러주세요. 수요가 모이면 마실곰이 제조사·브랜드와 직접 협의해,<br className="hidden md:inline" />
                가격과 조건을 갖춘 공동구매로 열어드립니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                <a
                  href="#vote"
                  className="flex items-center justify-center h-[48px] px-6 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{background:'#f2b866', color:'#183328'}}
                >
                  지금 투표하기
                </a>
                <a
                  href={kakaoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-[48px] px-6 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{background:'#fee500', color:'#191600'}}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#191600">
                    <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
                  </svg>
                  카카오톡으로 오픈 알림 받기
                </a>
                <a
                  href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-[48px] px-6 rounded-btn font-bold text-sm transition-opacity hover:opacity-80"
                  style={{background:'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color:'white'}}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1.2" fill="white" stroke="none"/>
                  </svg>
                  마실곰 Instagram
                </a>
              </div>
            </div>

            {/* 오른쪽: 마실곰 캐릭터 (원형) */}
            <div className="hidden md:flex flex-shrink-0 items-center justify-center self-center py-6">
              <div className="rounded-full overflow-hidden flex items-center justify-center" style={{width:'420px', height:'420px', background:'white'}}>
                <Image
                  src="/hero-bear.webp"
                  alt="마실곰 캐릭터"
                  width={355}
                  height={355}
                  className="object-contain"
                  style={{width:'355px', height:'355px'}}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━ 이용 방법 ━━━━━━ */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="container-main">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{color:'#e8a33d'}}>HOW IT WORKS</p>
          <h2 className="text-3xl mb-10" style={{color:'#183328'}}>투표부터 공구 오픈까지, 네 걸음</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n:1, title:'투표하기',       desc:'갖고 싶은 상품에 "소싱 희망" 버튼을 눌러주세요. 로그인 없이 가능해요.' },
              { n:2, title:'수요 확인',       desc:'목표 인원이 모이면 마실곰이 소싱 가능 여부를 검토합니다.' },
              { n:3, title:'제조사와 협의',   desc:'마실곰이 직접 제조사·브랜드에 연락해 공급가와 조건을 협의합니다.' },
              { n:4, title:'카톡으로 오픈 알림', desc:'공구가 열리면 투표하신 분께 카카오톡으로 먼저 안내드려요.', highlight: true },
            ].map(({ n, title, desc, highlight }) => (
              <div
                key={n}
                className="rounded-[20px] p-5"
                style={highlight
                  ? {background:'#fee9a8'}
                  : {background:'#fff8ec', border:'1px solid #eadcc2'}
                }
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black mb-3"
                  style={highlight ? {background:'#183328', color:'#fee500'} : {background:'#24493a', color:'white'}}
                >
                  {n}
                </div>
                <p className="font-bold text-sm mb-1" style={{color:'#183328'}}>{title}</p>
                <p className="text-xs font-semibold leading-relaxed" style={{color: highlight ? '#7a5c00' : '#4d5f55'}}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━ 소싱 희망 상품 투표 (ProductSection) ━━━━━━ */}
      {error ? (
        <div className="container-main py-20 text-center" style={{color:'#8a9e96'}}>
          <p>상품을 불러오는 중 오류가 발생했습니다. Supabase 연결을 확인해 주세요.</p>
        </div>
      ) : (
        <ProductSection products={products} kakaoUrl={kakaoUrl} />
      )}

      {/* ━━━━━━ 상품 요청 폼 ━━━━━━ */}
      <section id="request" style={{background:'#24493a'}} className="py-16">
        <div className="container-main">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
            <div className="flex-1">
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{color:'#f2b866'}}>REQUEST</p>
              <h2 className="text-3xl text-white mb-3">찾는 상품이 없나요?<br />직접 요청해 주세요</h2>
              <p className="text-sm leading-relaxed" style={{color:'#8aad9d'}}>
                상품명이나 링크만 남겨주시면, 투표 목록에 올려 수요를 확인해 드립니다.<br />
                요청이 쌓일수록 소싱 우선순위가 올라가요.
              </p>
            </div>
            <div className="flex-1">
              <RequestForm />
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━ 카카오톡 배너 ━━━━━━ */}
      <section className="py-10" style={{background:'#fee500'}}>
        <div className="container-main flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <p className="font-bold text-lg mb-1" style={{color:'#191600'}}>투표한 공구, 오픈 순간을 놓치지 마세요</p>
            <p className="text-sm" style={{color:'#5a4a00'}}>카카오톡 채널을 추가하면 오픈 일정 · 공구가 · 마감 임박 소식을 보내드려요.</p>
          </div>
          <a
            href={kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 h-12 px-6 rounded-btn font-bold text-sm transition-colors hover:opacity-90"
            style={{background:'#183328', color:'white'}}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
            </svg>
            카톡 친구 맺고 공구 알림 받기
          </a>
        </div>
      </section>

      {/* ━━━━━━ FAQ ━━━━━━ */}
      <section id="faq" className="py-16 bg-white">
        <div className="container-main max-w-2xl mx-auto">
          <h2 className="text-3xl text-center mb-10" style={{color:'#183328'}}>자주 묻는 질문</h2>
          <FAQ />
        </div>
      </section>
    </div>
  )
}
