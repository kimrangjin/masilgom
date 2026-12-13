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
    <div className="min-h-screen" style={{ background: '#faf8f4' }}>
      {/* 헤더 */}
      <section style={{ background: '#183328' }} className="py-10">
        <div className="container-main">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 transition-opacity hover:opacity-70"
            style={{ color: '#8aad9d' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            홈으로
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">공구중인 상품</h1>
          <p className="text-sm" style={{ color: '#8aad9d' }}>마실곰이 직접 운영하는 공동구매 상품 목록입니다.</p>
        </div>
      </section>

      {/* 상품 목록 */}
      <div className="container-main py-10">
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
