import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import InfluencerProductCard from '@/components/InfluencerProductCard'
import { getCategoryGroup, sortedGroups } from '@/lib/category-groups'

export const revalidate = 0

export const metadata: Metadata = {
  title: '공구 파트너 모집 | 마실곰',
  description: '취급 상품과 공구가를 확인하고 DM으로 상세내역을 요청해주세요.',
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

  const grouped: Record<string, Product[]> = {}
  for (const p of products) {
    const g = getCategoryGroup(p.category)
    ;(grouped[g] ??= []).push(p)
  }
  const groups = sortedGroups(grouped)

  return (
    <div>
      {/* 페이지 헤더 */}
      <section className="py-10 md:py-12" style={{background:'#1F3C88'}}>
        <div className="container-main">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{color:'#f2b866'}}>FOR INFLUENCERS</p>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl text-white">공구 파트너 모집</h1>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#f2b866', color:'#183328'}}>셀러 전용</span>
              </div>
              <p className="text-sm text-white opacity-80">취급 상품과 공구가를 확인하고 DM으로 상세내역을 요청해주세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 상품 목록 */}
      <section className="py-8 bg-white">
        <div className="container-main">
          {products.length === 0 ? (
            <div className="text-center py-24 rounded-2xl bg-white" style={{color:'#8a9e96'}}>
              <p className="text-lg mb-2">등록된 상품이 없습니다.</p>
              <p className="text-sm">인스타그램 DM으로 문의해 주세요.</p>
            </div>
          ) : groups.length <= 1 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map(p => (
                <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {groups.map(g => (
                <div key={g}>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="font-bold text-base whitespace-nowrap" style={{color:'#183328'}}>{g}</h2>
                    <div className="flex-1 h-px" style={{background:'#eadcc2'}} />
                    <span className="text-xs" style={{color:'#8a9e96'}}>{grouped[g].length}개</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {grouped[g].map(p => (
                      <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
