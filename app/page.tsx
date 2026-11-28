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

  return (
    <div>
      {/* 메인 배너 */}
      <section className="bg-green text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            마실곰이 소싱합니다
          </h1>
          <p className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            원하는 상품에 투표해 주세요.<br />
            수요가 모이면 마실곰이 직접 제조사와 협의해 공동구매로 만들어 드립니다.
          </p>
        </div>
      </section>

      {/* 카카오톡 배너 */}
      <section className="bg-[#FEE500] py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 text-[#3C1E1E]">
          <span className="text-sm font-medium">공동구매 소식을 가장 먼저 받아보세요</span>
          <a
            href={process.env.NEXT_PUBLIC_KAKAO_URL || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold bg-[#3C1E1E] text-[#FEE500] px-3 py-1.5 rounded-full hover:opacity-90 transition-opacity"
          >
            채널 추가하기
          </a>
        </div>
      </section>

      {/* 상품 목록 */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-main">소싱 희망 상품 목록</h2>
          <p className="text-gray-500 mt-1">원하는 상품에 소싱 희망 투표를 해주세요.</p>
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
