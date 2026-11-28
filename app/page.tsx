import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { Product } from '@/lib/types'
import ProductGrid from '@/components/ProductGrid'

export const revalidate = 0

export default async function Home() {
  const supabase = createClient()

  const { data, error } = await supabase
    .from('products')
    .select('*, votes(count)')
    .order('display_order', { ascending: true })

  type ProductRow = Omit<Product, 'vote_count'> & { votes: { count: number }[] }
  const products: Product[] = (data as ProductRow[] || []).map((item) => ({
    ...item,
    vote_count: item.votes?.[0]?.count ?? 0,
  }))

  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || '#'

  return (
    <div>
      {/* 메인 히어로 */}
      <section className="bg-green">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-center gap-10">
          <div className="relative w-32 h-32 flex-shrink-0 rounded-[1.5rem] overflow-hidden shadow-xl">
            <Image src="/masilgom-logo.jpg" alt="마실곰 로고" fill className="object-cover" />
          </div>
          <div className="text-white text-center md:text-left">
            <p className="text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-3">Masilgom Market</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
              마실곰이 소싱합니다
            </h1>
            <p className="text-white/75 text-sm md:text-base max-w-md leading-relaxed">
              원하는 상품에 투표해 주세요.<br />
              수요가 모이면 마실곰이 직접 제조사와 협의해<br />
              공동구매로 만들어 드립니다.
            </p>
          </div>
        </div>
      </section>

      {/* SNS 배너 */}
      <section className="flex">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3.5 flex items-center justify-center gap-2 text-white transition-opacity hover:opacity-90"
          style={{background:'linear-gradient(90deg,#833ab4,#fd1d1d,#fcaf45)'}}
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
          </svg>
          <span className="text-sm font-medium">마실곰 인스타 팔로우</span>
        </a>
        <a
          href={kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-[#FEE500] hover:bg-[#f0d800] py-3.5 flex items-center justify-center gap-2 text-[#3C1E1E] transition-colors"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
          </svg>
          <span className="text-sm font-medium">카카오톡 채널 추가하기</span>
        </a>
      </section>

      {/* 상품 목록 */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10 flex flex-col items-start gap-1">
          <span className="text-orange text-xs font-semibold tracking-[0.2em] uppercase">Sourcing Wishlist</span>
          <h2 className="text-3xl font-bold text-text-main">소싱 희망 상품 목록</h2>
          <p className="text-gray-400 mt-1 text-sm">원하는 상품에 소싱 희망 투표를 해주세요.</p>
        </div>

        {error ? (
          <div className="text-center py-20">
            <p className="text-gray-400">상품을 불러오는 중 오류가 발생했습니다.</p>
            <p className="text-gray-300 text-sm mt-1">Supabase 연결을 확인해 주세요.</p>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </section>
    </div>
  )
}
