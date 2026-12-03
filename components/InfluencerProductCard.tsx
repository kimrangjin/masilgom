import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/types'
import { formatPrice } from '@/lib/utils'

interface Props {
  product: Product
  dmUrl: string
}

export default function InfluencerProductCard({ product, dmUrl }: Props) {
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
        {/* 카테고리 배지 */}
        {product.category && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{background:'#fff8ec', color:'#183328', border:'1px solid #eadcc2'}}>
            {product.category}
          </span>
        )}
        {/* 종료 오버레이 */}
        {product.status === 'closed' && (
          <div className="absolute inset-0 flex items-center justify-center" style={{background:'rgba(0,0,0,0.45)'}}>
            <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{background:'rgba(255,255,255,0.15)', color:'white', border:'1.5px solid rgba(255,255,255,0.5)'}}>
              공구 종료
            </span>
          </div>
        )}
      </div>

      {/* 콘텐츠 */}
      <div className="p-5 flex flex-col flex-1">
        <p className="font-bold text-lg leading-snug mb-1" style={{color:'#183328'}}>{product.name}</p>
        {product.key_benefit && (
          <p className="text-sm mb-3 line-clamp-2" style={{color:'#4d5f55'}}>{product.key_benefit}</p>
        )}

        <div className="mt-auto">
          {product.group_price && (
            <p className="text-xl font-bold mb-3" style={{color:'#183328'}}>
              공구가 {formatPrice(product.group_price)}
            </p>
          )}
          <div className="flex gap-2">
            {product.status === 'closed' ? (
              <span className="flex-1 text-center text-sm font-bold py-2.5 rounded-btn cursor-default"
                style={{background:'#e8e8e8', color:'#999'}}>
                공구 종료
              </span>
            ) : (
              <a
                href={dmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center text-sm font-bold py-2.5 rounded-btn transition-opacity hover:opacity-90"
                style={{background:'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color:'white'}}
              >
                DM으로 문의하기
              </a>
            )}
            {product.slug && (
              <Link
                href={`/products/${product.slug}`}
                className="flex-shrink-0 text-sm font-medium px-4 py-2.5 rounded-btn border transition-colors hover:bg-cream"
                style={{borderColor:'#eadcc2', color:'#183328'}}
              >
                상세
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
