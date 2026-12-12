import Link from 'next/link'
import { Product } from '@/lib/types'
import InfluencerProductCard from '@/components/InfluencerProductCard'

const DM_URL = 'https://ig.me/m/masilgom_market'

interface Props {
  activeGroupBuys: Product[]
  influencerProducts: Product[]
  kakaoUrl: string
}

export default function HomeProductTabs({ influencerProducts }: Props) {
  return (
    <section className="py-8 bg-white">
      <div className="container-main">
        {/* 탭 헤더 */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex gap-1 p-1 rounded-xl" style={{background:'#f3ede2'}}>
              <button
                className="px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap"
                style={{background:'#f2b866', color:'#183328'}}
              >
                공구 파트너 모집
              </button>
            </div>
            <Link
              href="/live"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{background:'#bae6fd', color:'#0c4a6e'}}
            >
              공구중인 상품
            </Link>
            <Link
              href="/event"
              className="px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity hover:opacity-80"
              style={{background:'#F6D5C8', color:'#8B3A2A'}}
            >
              공구 참여 혜택 ❤️
            </Link>
          </div>
          <Link
            href="/products"
            className="text-sm font-bold flex items-center gap-1 transition-opacity hover:opacity-70 ml-auto"
            style={{color:'#183328'}}
          >
            전체 보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>

        {/* 공구 파트너 모집 */}
        {influencerProducts.length === 0 ? (
          <div className="text-center py-14 rounded-2xl bg-cream" style={{color:'#8a9e96'}}>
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
