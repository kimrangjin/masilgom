import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import InfluencerProductCard from '@/components/InfluencerProductCard'
import Pagination from '@/components/Pagination'

export const revalidate = 0

export const metadata: Metadata = {
  title: '공구 파트너 모집 | 마실곰',
  description: '취급 상품과 공구가를 확인하고 DM으로 상세내역을 요청하세요.',
}

const DM_URL = 'https://ig.me/m/masilgom_market'
const PER_PAGE = 6

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { page?: string }
}) {
  const page = Math.max(1, Number(searchParams.page ?? 1))
  const from = (page - 1) * PER_PAGE
  const to = from + PER_PAGE - 1

  const supabase = createClient()

  const { data: influencerData, count: influencerCount } = await supabase
    .from('products')
    .select('*', { count: 'exact' })
    .eq('type', 'influencer_available')
    .not('status', 'in', '("closed","dropped")')
    .order('sort_order', { ascending: true })
    .range(from, to)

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

  const totalPages = Math.ceil((influencerCount ?? 0) / PER_PAGE)

  return (
    <div>
      {/* 페이지 헤더 */}
      <section className="py-10 md:py-14" style={{background:'#1F3C88'}}>
        <div className="container-main">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{color:'#f2b866'}}>FOR INFLUENCERS</p>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl text-white">공구 파트너 모집</h1>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#f2b866', color:'#183328'}}>인플루언서 전용</span>
              </div>
              <p className="text-sm text-white opacity-80">취급 상품과 공구가를 확인하고 DM으로 상세내역을 요청하세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 상품 목록 */}
      <section className="py-10 md:py-14 bg-white">
        <div className="container-main">
          {products.length === 0 ? (
            <div className="text-center py-24 rounded-2xl bg-white" style={{color:'#8a9e96'}}>
              <p className="text-lg mb-2">등록된 상품이 없습니다.</p>
              <p className="text-sm">인스타그램 DM으로 문의해 주세요.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {products.map((product) => (
                  <InfluencerProductCard key={product.id} product={product} dmUrl={DM_URL} />
                ))}
              </div>
              <Pagination currentPage={page} totalPages={totalPages} basePath="/products" />
            </>
          )}
        </div>
      </section>
    </div>
  )
}
