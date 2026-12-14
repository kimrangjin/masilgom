'use client'

import Link from 'next/link'
import { Product } from '@/lib/types'
import InfluencerProductCard from '@/components/InfluencerProductCard'



const DM_URL = 'https://ig.me/m/masilgom_market'

interface Props {
  influencerProducts: Product[]
  kakaoUrl: string
}

export default function HomeProductTabs({ influencerProducts }: Props) {
  return (
    <section id="product-tabs" className="py-8 bg-white">
      <div className="container-main">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              href="/products"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{ background: '#0ea5e9', color: '#fff' }}
            >
              공구 파트너 모집 🤝
            </Link>
            <Link
              href="/groupbuy"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{ background: '#f5a623', color: '#fff' }}
            >
              공구 꿀템 보기 🍯
            </Link>
            <Link
              href="/event"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{ background: 'linear-gradient(90deg,#ff6fa8,#ff4d6d)', color: '#fff' }}
            >
              공구 참여 혜택 ❤️
            </Link>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold flex items-center gap-1 transition-opacity hover:opacity-70 ml-auto"
            style={{ color: '#183328' }}
          >
            전체 보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>

        {influencerProducts.length === 0 ? (
          <div className="text-center py-14 rounded-2xl bg-cream" style={{ color: '#8a9e96' }}>
            <p className="text-base mb-1">등록된 상품이 없습니다.</p>
            <p className="text-sm">인스타그램 DM으로 문의해 주세요.</p>
          </div>
        ) : (() => {
          const grouped: Record<string, Product[]> = {}
          for (const p of influencerProducts) {
            const cat = p.category || '기타'
            ;(grouped[cat] ??= []).push(p)
          }
          const categories = Object.keys(grouped)
          if (categories.length <= 1) {
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {influencerProducts.map(p => <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />)}
              </div>
            )
          }
          return (
            <div className="flex flex-col gap-10">
              {categories.map(cat => (
                <div key={cat}>
                  <div className="flex items-center gap-3 mb-5">
                    <h3 className="font-bold text-base whitespace-nowrap" style={{ color: '#183328' }}>{cat}</h3>
                    <div className="flex-1 h-px" style={{ background: '#eadcc2' }} />
                    <span className="text-xs" style={{ color: '#8a9e96' }}>{grouped[cat].length}개</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {grouped[cat].map(p => <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />)}
                  </div>
                </div>
              ))}
            </div>
          )
        })()}
      </div>
    </section>
  )
}
