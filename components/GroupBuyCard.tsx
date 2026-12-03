import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/types'
import { calcDiscount, formatPrice, calcDday } from '@/lib/utils'

interface Props {
  product: Product
}

export default function GroupBuyCard({ product }: Props) {
  const discount = calcDiscount(product.store_price, product.group_price)
  const dday = calcDday(product.end_date)

  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow overflow-hidden flex flex-col">
      {/* 이미지 */}
      <div className="relative aspect-square bg-cream">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-2"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{color:'#c8b89a'}}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.3">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
            </svg>
          </div>
        )}
        {/* D-day 배지 */}
        {dday && dday !== '종료' && (
          <span className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full text-white"
            style={{background: dday === 'D-day' ? '#ef4444' : '#183328'}}>
            {dday}
          </span>
        )}
        {/* 할인율 배지 */}
        {discount !== null && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{background:'#f2b866', color:'#183328'}}>
            {discount}% OFF
          </span>
        )}
      </div>

      {/* 콘텐츠 */}
      <div className="p-5 flex flex-col flex-1">
        <p className="font-bold text-lg leading-snug mb-1" style={{color:'#183328'}}>{product.name}</p>
        {product.key_benefit && (
          <p className="text-sm mb-3 line-clamp-1" style={{color:'#4d5f55'}}>{product.key_benefit}</p>
        )}

        {/* 가격 */}
        <div className="mt-auto">
          {product.store_price && (
            <p className="text-sm line-through mb-0.5" style={{color:'#8a9e96'}}>
              스토어가 {formatPrice(product.store_price)}
            </p>
          )}
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {product.group_price && (
              <p className="text-xl font-bold" style={{color:'#183328'}}>
                공구가 {formatPrice(product.group_price)}
              </p>
            )}
            {discount !== null && (
              <span className="text-sm font-bold px-2.5 py-0.5 rounded-full" style={{background:'#fee3e3', color:'#c0392b'}}>
                {discount}% 할인
              </span>
            )}
          </div>

          {/* 버튼 */}
          <div className="flex gap-2">
            {product.payment_url && (
              <a
                href={product.payment_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center text-sm font-bold py-2.5 rounded-btn text-white transition-opacity hover:opacity-90"
                style={{background:'#183328'}}
              >
                공구가로 구매하기
              </a>
            )}
            {product.slug && (
              <Link
                href={`/products/${product.slug}`}
                className="flex-shrink-0 text-sm font-medium px-4 py-2.5 rounded-btn border transition-colors hover:bg-cream"
                style={{borderColor:'#eadcc2', color:'#183328'}}
              >
                자세히 보기
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
