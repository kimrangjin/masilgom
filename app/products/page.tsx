import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import InfluencerProductCard from '@/components/InfluencerProductCard'

export const revalidate = 0

export const metadata: Metadata = {
  title: '공구 가능 상품 | 마실곰',
  description: '취급 상품과 공구가를 확인하고 DM으로 상세내역을 요청하세요.',
}

const DM_URL = 'https://ig.me/m/masilgom_market'

export default async function ProductsPage() {
  const supabase = createClient()

  const { data: influencerData } = await supabase
    .from('products')
    .select('*')
    .eq('type', 'influencer_available')
    .not('status', 'in', '("closed","dropped")')
    .order('sort_order', { ascending: true })

  const { data: closedGroupBuyData } = await supabase
    .from('products')
    .select('*')
    .eq('type', 'active_groupbuy')
    .eq('status', 'closed')
    .order('sort_order', { ascending: true })

  const products: Product[] = [
    ...((influencerData as Product[]) || []),
    ...((closedGroupBuyData as Product[]) || []),
  ]

  return (
    <div>
      {/* 페이지 헤더 */}
      <section className="py-14" style={{background:'linear-gradient(135deg, #1a3a5c 0%, #1e5799 50%, #2980b9 100%)'}}>
        <div className="container-main">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <p className="text-xs font-bold tracking-widest uppercase" style={{color:'#7ec8e3'}}>FOR INFLUENCERS</p>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full" style={{background:'rgba(255,255,255,0.2)', color:'white', border:'1px solid rgba(255,255,255,0.4)'}}>인플루언서 전용</span>
              </div>
              <h1 className="text-4xl text-white mb-2">공구 가능 상품</h1>
              <p className="text-sm" style={{color:'#b8d9ec'}}>취급 상품과 공구가를 확인하고 DM으로 상세내역을 요청하세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 상품 목록 */}
      <section className="py-14 bg-white">
        <div className="container-main">
          {products.length === 0 ? (
            <div className="text-center py-24 rounded-2xl bg-white" style={{color:'#8a9e96'}}>
              <p className="text-lg mb-2">등록된 상품이 없습니다.</p>
              <p className="text-sm">인스타그램 DM으로 문의해 주세요.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <InfluencerProductCard key={product.id} product={product} dmUrl={DM_URL} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
