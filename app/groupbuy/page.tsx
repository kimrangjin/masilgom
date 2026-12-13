import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import GroupBuyCard from '@/components/GroupBuyCard'

export const revalidate = 0

export default async function GroupBuyPage() {
  const supabase = createClient()
  const now = new Date().toISOString()

  await Promise.all([
    supabase.from('products').update({ status: 'live' }).in('type', ['active_groupbuy', 'both']).eq('status', 'upcoming').lte('start_date', now).not('start_date', 'is', null),
    supabase.from('products').update({ status: 'closed' }).in('type', ['active_groupbuy', 'both']).not('status', 'in', '("closed","dropped")').lt('end_date', now).not('end_date', 'is', null),
  ])

  const { data } = await supabase
    .from('products')
    .select('*')
    .in('type', ['active_groupbuy', 'both'])
    .not('status', 'in', '("closed","dropped")')
    .order('sort_order', { ascending: true })

  const products: Product[] = (data as Product[]) || []

  return (
    <div>
      {/* 헤더 */}
      <section className="py-10 md:py-14" style={{ background: '#1F3C88' }}>
        <div className="container-main">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#B9C99B' }}>FOR SHOPPERS</p>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl text-white">공구중인 상품</h1>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#B9C99B', color: '#2d3a1e' }}>구매자 참여</span>
              </div>
              <p className="text-sm text-white opacity-80">마실곰과 셀러가 협업하는 공동구매 상품 목록입니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 상품 목록 */}
      <div className="container-main py-10 md:py-14 bg-white">
        {products.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-white shadow-sm" style={{ color: '#8a9e96' }}>
            <p className="text-5xl mb-4">🛒</p>
            <p className="text-lg font-bold mb-1" style={{ color: '#183328' }}>현재 진행 중인 공구가 없습니다.</p>
            <p className="text-sm mb-6">곧 새로운 공구가 오픈될 예정이에요!</p>
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-btn transition-opacity hover:opacity-80"
              style={{ background: '#B9C99B', color: '#2d3a1e' }}>
              홈으로 돌아가기
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map(p => <GroupBuyCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
