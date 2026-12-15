import Image from 'next/image'
import { Product } from '@/lib/types'
import { formatPrice, calcDiscount } from '@/lib/utils'

interface Props {
  brand: string
  products: Product[]
  dmUrl: string
}

export default function BrandLineupSection({ brand, products, dmUrl }: Props) {
  return (
    <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#eadcc2' }}>
      {/* 브랜드 헤더 */}
      <div className="flex items-center justify-between px-5 py-4" style={{ background: '#1F3C88' }}>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: '#f2b866', color: '#183328' }}>라인업</span>
          <h2 className="text-lg font-bold text-white tracking-wide">{brand}</h2>
        </div>
        <span className="text-xs text-white opacity-60">{products.length}종</span>
      </div>

      {/* 가로 스크롤 카드 */}
      <div
        className="flex gap-3 overflow-x-auto p-4"
        style={{ background: '#fafaf8', scrollbarWidth: 'thin', scrollbarColor: '#eadcc2 transparent' }}
      >
        {products.map(p => (
          <LineupCard key={p.id} product={p} dmUrl={dmUrl} />
        ))}
      </div>
    </div>
  )
}

function LineupCard({ product, dmUrl }: { product: Product; dmUrl: string }) {
  const discount = calcDiscount(product.store_price, product.group_price)

  return (
    <div
      className="flex-shrink-0 bg-white rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
      style={{ width: '168px', border: '1px solid #f0ebe0' }}
    >
      {/* 이미지 */}
      <div className="relative bg-cream" style={{ aspectRatio: '1', width: '168px', height: '168px' }}>
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="168px"
            className="object-contain p-2"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ color: '#c8b89a' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
          </div>
        )}
        {product.category && (
          <span className="absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(255,255,255,0.92)', color: '#183328', fontSize: '10px' }}>
            {product.category}
          </span>
        )}
        {product.status === 'closed' && (
          <div className="absolute inset-0 flex items-center justify-center rounded-t-xl"
            style={{ background: 'rgba(0,0,0,0.42)' }}>
            <span className="text-xs font-bold text-white">종료</span>
          </div>
        )}
      </div>

      {/* 콘텐츠 */}
      <div className="p-3 flex flex-col flex-1 gap-2">
        <p className="font-bold text-sm leading-snug line-clamp-2" style={{ color: '#183328', wordBreak: 'keep-all' }}>
          {product.name}
        </p>

        {/* 가격 */}
        <div className="flex flex-col gap-0.5">
          {discount !== null && (
            <span className="text-xs font-bold px-1.5 py-0.5 rounded-full self-start"
              style={{ background: '#fee3e3', color: '#dc2626' }}>
              {discount}% 할인
            </span>
          )}
          {product.options && product.options.length > 0 ? (
            <p className="text-sm font-bold" style={{ color: '#183328' }}>
              {formatPrice(product.options[0].price)}~
            </p>
          ) : product.group_price ? (
            <p className="text-sm font-bold" style={{ color: '#183328' }}>
              {formatPrice(product.group_price)}
            </p>
          ) : null}
        </div>

        {/* 버튼 */}
        <div className="mt-auto">
          {product.sale_url && (
            <a
              href={product.sale_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center text-xs font-bold py-2 rounded-lg mb-1.5 transition-opacity hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #03C75A 0%, #2DB400 100%)', color: 'white' }}
            >
              스토어 보기
            </a>
          )}
          {product.status === 'closed' ? (
            <span className="block w-full text-center text-xs font-bold py-2 rounded-lg cursor-default"
              style={{ background: '#e8e8e8', color: '#999' }}>
              공구 종료
            </span>
          ) : (
            <a
              href={dmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center text-xs font-bold py-2 rounded-lg transition-opacity hover:opacity-90"
              style={{ background: 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', color: 'white' }}
            >
              공구 협업 (DM)
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
