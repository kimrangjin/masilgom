'use client'

import Link from 'next/link'
import { Product } from '@/lib/types'
import InfluencerProductCard from '@/components/InfluencerProductCard'
import BrandLineupSection from '@/components/BrandLineupSection'
import { getCategoryGroup, sortedGroups } from '@/lib/category-groups'

const DM_URL = 'https://ig.me/m/masilgom_market'

interface Props {
  influencerProducts: Product[]
  kakaoUrl: string
}

export default function HomeProductTabs({ influencerProducts }: Props) {
  // 브랜드 라인업 분리
  const brandMap: Record<string, Product[]> = {}
  const regularProducts: Product[] = []

  for (const p of influencerProducts) {
    if (p.brand) {
      ;(brandMap[p.brand] ??= []).push(p)
    } else {
      regularProducts.push(p)
    }
  }

  const lineupBrands: string[] = []
  for (const brand of Object.keys(brandMap)) {
    if (brandMap[brand].length >= 2) {
      lineupBrands.push(brand)
    } else {
      regularProducts.push(...brandMap[brand])
    }
  }

  const grouped: Record<string, Product[]> = {}
  for (const p of regularProducts) {
    const g = getCategoryGroup(p.category)
    ;(grouped[g] ??= []).push(p)
  }
  const groups = sortedGroups(grouped)

  return (
    <section id="product-tabs" className="py-6 bg-white">
      <div className="container-main">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Link href="/products" className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80" style={{ background: '#0ea5e9', color: '#fff' }}>
              공구 파트너 모집 🤝
            </Link>
            <Link href="/groupbuy" className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80" style={{ background: '#f5a623', color: '#fff' }}>
              공구 꿀템 보기 🍯
            </Link>
            <Link href="/event" className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80" style={{ background: 'linear-gradient(90deg,#ff6fa8,#ff4d6d)', color: '#fff' }}>
              공구 참여 혜택 ❤️
            </Link>
          </div>
          <Link href="/products" className="text-sm font-bold flex items-center gap-1 transition-opacity hover:opacity-70 ml-auto" style={{ color: '#183328' }}>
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
          <div className="flex flex-col gap-8">
            {/* 브랜드 라인업 섹션 */}
            {lineupBrands.map(brand => (
              <BrandLineupSection
                key={brand}
                brand={brand}
                products={brandMap[brand]}
                dmUrl={DM_URL}
              />
            ))}

            {/* 일반 카드 */}
            {regularProducts.length > 0 && (
              groups.length <= 1 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {regularProducts.map(p => <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />)}
                </div>
              ) : (
                <div className="flex flex-col gap-8">
                  {groups.map(g => (
                    <div key={g}>
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="font-bold text-sm whitespace-nowrap" style={{ color: '#183328' }}>{g}</h3>
                        <div className="flex-1 h-px" style={{ background: '#eadcc2' }} />
                        <span className="text-xs" style={{ color: '#8a9e96' }}>{grouped[g].length}개</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {grouped[g].map(p => <InfluencerProductCard key={p.id} product={p} dmUrl={DM_URL} />)}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}
      </div>
    </section>
  )
}
