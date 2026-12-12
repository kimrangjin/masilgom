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
    supabase.from('products').update({ status: 'live' }).eq('type', 'active_groupbuy').eq('status', 'upcoming').lte('start_date', now).not('start_date', 'is', null),
    supabase.from('products').update({ status: 'closed' }).eq('type', 'active_groupbuy').not('status', 'in', '("closed","dropped")').lt('end_date', now).not('end_date', 'is', null),
  ])

  const [
    { data: activeData },
    { data: influencerData },
    { data: closedGroupBuyData },
  ] = await Promise.all([
    supabase.from('products').select('*').eq('type', 'active_groupbuy').not('status', 'in', '("closed","dropped")').order('sort_order', { ascending: true }),
    supabase.from('products').select('*').eq('type', 'influencer_available').not('status', 'in', '("closed","dropped")').order('sort_order', { ascending: true }),
    supabase.from('products').select('*').eq('type', 'active_groupbuy').eq('status', 'closed').order('sort_order', { ascending: true }),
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
                <Link
                  href="/event"
                  className="flex items-center justify-center h-[48px] px-7 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#F6D5C8', color: '#8B3A2A' }}
                >
                  공구 참여 혜택 ❤️
                </Link>
              </div>

              {/* 카카오채널 추가 배너 */}
              <a
                href={kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-3 px-5 py-3 rounded-xl transition-opacity hover:opacity-90 self-start"
                style={{ background: '#fee500' }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#191600" className="flex-shrink-0">
                  <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
                </svg>
                <div className="flex flex-col leading-tight">
                  <span className="text-xs" style={{ color: '#5a4800' }}>최저가보다 더 싼 공구가 소식을 전해드릴게요</span>
                  <span className="text-sm font-bold" style={{ color: '#191600' }}>마실곰 카카오채널 추가하기 →</span>
                </div>
              </a>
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