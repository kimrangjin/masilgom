import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import NotificationSection from '@/components/NotificationSection'
import HomeProductTabs from '@/components/HomeProductTabs'
import HomeEventSection from '@/components/HomeEventSection'

export const revalidate = 0

export default async function Home() {
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || 'https://pf.kakao.com/_MxixgPX'
  const instaUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/masilgom_market/'

  const supabase = createClient()

  const now = new Date().toISOString()

  // ?곹깭 ?낅뜲?댄듃 2媛?蹂묐젹 ?ㅽ뻾
  await Promise.all([
    supabase
      .from('products')
      .update({ status: 'live' })
      .eq('type', 'active_groupbuy')
      .eq('status', 'upcoming')
      .lte('start_date', now)
      .not('start_date', 'is', null),
    supabase
      .from('products')
      .update({ status: 'closed' })
      .eq('type', 'active_groupbuy')
      .not('status', 'in', '("closed","dropped")')
      .lt('end_date', now)
      .not('end_date', 'is', null),
  ])

  // ?곹뭹 議고쉶 3媛?蹂묐젹 ?ㅽ뻾
  const [
    { data: activeData },
    { data: influencerData },
    { data: closedGroupBuyData },
  ] = await Promise.all([
    supabase
      .from('products')
      .select('*')
      .eq('type', 'active_groupbuy')
      .not('status', 'in', '("closed","dropped")')
      .order('sort_order', { ascending: true }),
    supabase
      .from('products')
      .select('*')
      .eq('type', 'influencer_available')
      .not('status', 'in', '("closed","dropped")')
      .order('sort_order', { ascending: true }),
    supabase
      .from('products')
      .select('*')
      .eq('type', 'active_groupbuy')
      .eq('status', 'closed')
      .order('sort_order', { ascending: true }),
  ])

  const activeGroupBuys: Product[] = (activeData as Product[]) || []
  const influencerProducts: Product[] = [
    ...((influencerData as Product[]) || []),
    ...((closedGroupBuyData as Product[]) || []),
  ]

  return (
    <div>
      {/* ?곣봺???덉뼱濡??곣봺??*/}
      <section style={{ background: '#183328' }} className="overflow-hidden">
        <div className="container-main">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="flex-1 py-8 md:py-12 md:pr-10 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: '#e8a33d' }}>
                MASILGOM 쨌 ?명뵆猷⑥뼵??怨듬룞援щℓ ?뚰듃??
              </p>
              <h1 className="text-4xl md:text-5xl leading-tight mb-4 text-white">
                留덉떎怨곌낵 ?④퍡 ?щ뒗<br />
                怨듬룞援щℓ
              </h1>
              <p className="text-sm md:text-base leading-relaxed mb-7" style={{ color: '#8aad9d' }}>
                痍④툒 ?곹뭹怨?怨듦뎄媛瑜??뺤씤?섍퀬 DM?쇰줈 ?곸꽭?댁뿭??諛쏆븘蹂댁꽭??
              </p>
              <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                <a
                  href="/products"
                  className="flex items-center justify-center h-[48px] px-7 rounded-btn font-bold text-sm transition-opacity hover:opacity-90"
                  style={{ background: '#f2b866', color: '#183328' }}
                >
                  怨듦뎄 ?뚰듃??紐⑥쭛
                </a>
              </div>
            </div>
            <div className="hidden md:flex flex-shrink-0 items-center justify-center self-center py-6">
              <div className="rounded-full overflow-hidden flex items-center justify-center" style={{ width: '380px', height: '380px', background: 'white' }}>
                <Image
                  src="/hero-bear.webp"
                  alt="留덉떎怨?罹먮┃??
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

      {/* ?곣봺???곹뭹 ???곣봺??*/}
      <HomeProductTabs
        activeGroupBuys={activeGroupBuys}
        influencerProducts={influencerProducts}
        kakaoUrl={kakaoUrl}
      />

      {/* ?곣봺??援щℓ?몄쬆 ?ㅼ쟻 (釉뚮옖???뚯떛 ?덊띁?곗뒪) ?곣봺??*/}
      <HomeEventSection />

      {/* ?곣봺???뚯떇 諛쏄린 ?곣봺??*/}
      <NotificationSection kakaoUrl={kakaoUrl} instaUrl={instaUrl} />
    </div>
  )
}

