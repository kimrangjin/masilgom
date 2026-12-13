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
              style={{ background: 'linear-gradient(90deg,#43e0d3,#3a86d4,#6c5ce7)', color: '#fff' }}
            >
              공구 파트너 모집
            </Link>
            <Link
              href="/groupbuy"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{ background: 'linear-gradient(90deg,#f9f047,#f5a623,#ff6348)', color: '#fff', boxShadow: '0 0 14px rgba(245,166,35,0.5)' }}
            >
              공구 꿀템 보기 <span style={{ filter: 'brightness(0) invert(1)' }}>🍯</span>
            </Link>
            <Link
              href="/event"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{ background: 'linear-gradient(90deg,#ff9ff3,#ee2a7b,#c2255c)', color: '#fff' }}
            >
              공구 참여 혜택 <span style={{ filter: 'brightness(0) invert(1)' }}>❤️</span>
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
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {influencerProducts.map(p => <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />)}
          </div>
        )}
      </div>
    </section>
  )
}
