import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import NotificationSection from '@/components/NotificationSection'
import HomeProductTabs from '@/components/HomeProductTabs'

export const revalidate = 0

export default async function Home() {
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || 'https://pf.kakao.com/_MxixgPX'
  const instaUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/masilgom_market/'

  const supabase = createClient()
  const now = new Date().toISOString()

  await Promise.all([
    supabase.from('products').update({ status: 'live' }).in('type', ['active_groupbuy', 'both']).eq('status', 'upcoming').lte('start_date', now).not('start_date', 'is', null),
    supabase.from('products').update({ status: 'closed' }).in('type', ['active_groupbuy', 'both']).not('status', 'in', '("closed","dropped")').lt('end_date', now).not('end_date', 'is', null),
  ])

  const [
    { data: activeData },
    { data: influencerData },
    { data: closedGroupBuyData },
  ] = await Promise.all([
    supabase.from('products').select('*').in('type', ['active_groupbuy', 'both']).not('status', 'in', '("closed","dropped")').order('sort_order', { ascending: true }),
    supabase.from('products').select('*').in('type', ['influencer_available', 'both']).not('status', 'in', '("closed","dropped")').order('sort_order', { ascending: true }),
    supabase.from('products').select('*').in('type', ['active_groupbuy', 'both']).eq('status', 'closed').order('sort_order', { ascending: true }),
  ])

  const activeGroupBuys: Product[] = (activeData as Product[]) || []
  const influencerProducts: Product[] = [
    ...((influencerData as Product[]) || []),
    ...((closedGroupBuyData as Product[]) || []),
  ]

  return (
    <div>
      {/* 히어로 */}
      <section style={{ background: '#183328' }} className="overflow-hidden">
        <div className="container-main">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="flex-1 py-8 md:py-12 md:pr-10 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: '#e8a33d' }}>
                MASILGOM · 인플루언서 공동구매 파트너
              </p>
              <h1 className="text-4xl md:text-5xl leading-tight mb-4 text-white">
                마실곰과 함께 여는<br />
                공동구매
              </h1>
              <p className="text-sm md:text-base leading-relaxed mb-7" style={{ color: '#8aad9d' }}>
                취급 상품과 공구가를 확인하고 DM으로 상세내역을 받아보세요.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                <a
                  href="/products"
                  className="flex items-center justify-center h-[48px] px-7 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#f2b866', color: '#183328' }}
                >
                  공구 파트너 모집
                </a>
                <a
                  href="/?tab=groupbuy"
                  className="flex items-center justify-center h-[48px] px-7 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#bae6fd', color: '#0c4a6e' }}
                >
                  공구중인 상품
                </a>
                <Link
                  href="/event"
                  className="flex items-center justify-center h-[48px] px-7 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#F6D5C8', color: '#8B3A2A' }}
                >
                  공구 참여 혜택 ❤️
                </Link>
                <a
                  href={instaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-[48px] px-7 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: 'linear-gradient(90deg,#f9ce34,#ee2a7b,#6228d7)', color: '#fff' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                  마실곰 Instagram
                </a>
              </div>
            </div>
            <div className="hidden md:flex flex-shrink-0 items-center justify-center self-center py-6">
              <div className="rounded-full overflow-hidden flex items-center justify-center" style={{ width: '380px', height: '380px', background: 'white' }}>
                <Image
                  src="/hero-bear.webp"
                  alt="마실곰 캐릭터"
                  width={320}
                  height={320}
                  className="object-contain"
                  style={{ width: '320px', height: '320px' }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 이벤트 띠배너 */}
      <Link href="/event" className="block w-full py-3 text-center text-sm font-bold transition-opacity hover:opacity-90" style={{ background: '#fff0d6', color: '#c47f00' }}>
        공구 참여 혜택 ❤️ — 구매 후 인증하고 경품 받아가세요! &rarr;
      </Link>

      {/* 상품 탭 */}
      <HomeProductTabs
        activeGroupBuys={activeGroupBuys}
        influencerProducts={influencerProducts}
        kakaoUrl={kakaoUrl}
      />

      {/* 소식 받기 */}
      <NotificationSection kakaoUrl={kakaoUrl} instaUrl={instaUrl} />
    </div>
  )
}