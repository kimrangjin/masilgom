import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import GroupBuyCard from '@/components/GroupBuyCard'

export const revalidate = 0

export const metadata: Metadata = {
  title: '진행중인 공구 | 마실곰',
  description: '마실곰이 직접 운영하는 공동구매 목록입니다.',
}

export default async function LivePage() {
  const supabase = createClient()

  const now = new Date().toISOString()

  // 시작일 도달한 공구 자동 활성화 (upcoming → live)
  await supabase
    .from('products')
    .update({ status: 'live' })
    .eq('type', 'active_groupbuy')
    .eq('status', 'upcoming')
    .lte('start_date', now)
    .not('start_date', 'is', null)

  // 마감일 지난 공구 자동 종료
  await supabase
    .from('products')
    .update({ status: 'closed' })
    .eq('type', 'active_groupbuy')
    .not('status', 'in', '("closed","dropped")')
    .lt('end_date', now)
    .not('end_date', 'is', null)

  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('type', 'active_groupbuy')
    .not('status', 'in', '("closed","dropped")')
    .order('sort_order', { ascending: true })

  const products: Product[] = (data as Product[]) || []

  return (
    <div>
      {/* 페이지 헤더 */}
      <section className="py-14" style={{background:'#183328'}}>
        <div className="container-main">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{color:'#7ec8e3'}}>LIVE GROUP BUY</p>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl text-white">진행중인 공구</h1>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'rgba(255,255,255,0.2)', color:'white', border:'1px solid rgba(255,255,255,0.4)'}}>고객 전용</span>
          </div>
          <p className="text-sm" style={{color:'#b8d9ec'}}>마실곰이 직접 운영하는 공동구매입니다. 네이버스토어에서 바로 구매하세요.</p>
        </div>
      </section>

      {/* 상품 목록 */}
      <section className="py-14 bg-white">
        <div className="container-main">
          {products.length === 0 ? (
            <div className="text-center py-24 rounded-2xl border" style={{borderColor:'#eadcc2', color:'#8a9e96'}}>
              <p className="text-lg mb-2">현재 진행 중인 공구가 없습니다.</p>
              <p className="text-sm">카카오 채널을 추가하면 새 공구 오픈 소식을 가장 먼저 받아볼 수 있어요.</p>
              <a
                href={process.env.NEXT_PUBLIC_KAKAO_URL || 'https://pf.kakao.com/_MxixgPX'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 font-bold text-sm px-6 h-11 rounded-btn"
                style={{background:'#fee500', color:'#191600'}}
              >
                카카오 채널 추가하기
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <GroupBuyCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
