'use client'

import { useState } from 'react'
import { Product } from '@/lib/types'
import ProductCard from './ProductCard'

const FILTER_OPTIONS = [
  { value: 'all',         label: '전체',           activeStyle: { background:'#183328', color:'white' },         inactiveStyle: { background:'white', color:'#4d5f55', border:'1.5px solid #eadcc2' } },
  { value: 'surveying',   label: '함께 고르는 중', activeStyle: { background:'#183328', color:'white' },         inactiveStyle: { background:'white', color:'#4d5f55', border:'1.5px solid #eadcc2' } },
  { value: 'negotiating', label: '열심히 조율 중', activeStyle: { background:'#0ea5e9', color:'white' },         inactiveStyle: { background:'#e0f2fe', color:'#0369a1', border:'1.5px solid #7dd3fc' } },
  { value: 'upcoming',    label: '커밍순! 오픈 임박', activeStyle: { background:'#16a34a', color:'white' },      inactiveStyle: { background:'#dcfce7', color:'#15803d', border:'1.5px solid #86efac' } },
  { value: 'live',        label: '공구 진행중',       activeStyle: { background:'#ec4899', color:'white' },      inactiveStyle: { background:'#fce7f3', color:'#9d174d', border:'1.5px solid #f9a8d4' } },
]

interface ProductSectionProps {
  products: Product[]
  kakaoUrl: string
}

export default function ProductSection({ products, kakaoUrl }: ProductSectionProps) {
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState<'votes' | 'newest'>('votes')

  const visible = products
    .filter((p) => p.status !== 'closed' && p.status !== 'dropped')
    .filter((p) => filter === 'all' || p.status === filter)
    .sort((a, b) =>
      sort === 'votes'
        ? b.vote_count - a.vote_count
        : new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )

  return (
    <section id="vote" className="py-16">
      <div className="container-main">
        {/* 헤더 */}
        <div className="mb-8">
          <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{color:'#e8a33d'}}>PICK YOUR ITEM</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl mb-2" style={{color:'#183328'}}>어떤 꿀템으로 공구할까요?</h2>
              <span className="inline-flex items-center gap-1 text-sm font-bold px-4 py-2 rounded-full" style={{background:'#fff3cd', color:'#7a5c00'}}>
                🔥 333명 모이면 바로 공구 런칭!
              </span>
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as 'votes' | 'newest')}
              className="text-xs border rounded-btn px-3 py-1.5 self-start sm:self-auto"
              style={{borderColor:'#eadcc2', color:'#4d5f55', background:'white'}}
            >
              <option value="votes">투표 많은 순</option>
              <option value="newest">최신순</option>
            </select>
          </div>

        </div>

        {/* 필터 칩 */}
        <div className="filter-chips pb-1 mb-8">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.value
            return (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value)}
                className="flex-shrink-0 text-sm font-medium px-4 h-9 rounded-btn transition-all"
                style={active ? opt.activeStyle : opt.inactiveStyle}
              >
                {opt.label}
              </button>
            )
          })}
        </div>

        {/* 그리드 */}
        {visible.length === 0 ? (
          <div className="text-center py-20" style={{color:'#8a9e96'}}>
            <p className="text-base">해당 상태의 상품이 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} kakaoUrl={kakaoUrl} />
            ))}
          </div>
        )}

        {products.some((p) => p.status === 'dropped' || p.status === 'closed') && (
          <p className="text-xs text-center mt-8" style={{color:'#8a9e96'}}>
            ※ 종료되거나 소싱이 어려워진 상품은 목록에서 제외됩니다.
          </p>
        )}
      </div>
    </section>
  )
}
