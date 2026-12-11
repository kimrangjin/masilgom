import Image from 'next/image'
import { Product, SAMPLE_SUPPORT_LABELS, BRAND_SHIPPING_LABELS } from '@/lib/types'
import { calcDiscount, formatPrice } from '@/lib/utils'

interface Props {
  product: Product
  dmUrl: string
}

export default function InfluencerProductCard({ product, dmUrl }: Props) {
  const discount = calcDiscount(product.store_price, product.group_price)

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
        {product.category && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{background:'#fff8ec', color:'#183328', border:'1px solid #eadcc2'}}>
            {product.category}
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-row items-center gap-1.5">
          {product.sales_record && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
              style={{background:'#e91e8c'}}>
              #{product.sales_record}
            </span>
          )}
          <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
            style={{background:'#1F3C88'}}>
            셀러 전용
          </span>
        </div>
        {product.status === 'closed' && (
          <div className="absolute inset-0 flex items-center justify-center" style={{background:'rgba(0,0,0,0.45)'}}>
            <span className="text-sm font-bold px-4 py-1.5 rounded-full" style={{background:'rgba(255,255,255,0.15)', color:'white', border:'1.5px solid rgba(255,255,255,0.5)'}}>
              공구 종료
            </span>
          </div>
        )}
      </div>

      {/* 콘텐츠 */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* 상품명 */}
        <p className="font-bold text-base leading-snug line-clamp-2" style={{color:'#183328', wordBreak:'keep-all'}}>{product.name}</p>

        {/* 서비스 태그 */}
        {(product.sample_support || product.brand_handles_shipping || product.brand_handles_cs || product.free_shipping_threshold) && (
          <div className="flex flex-wrap gap-1.5">
            {product.sample_support && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{
                  background: product.sample_support === 'free' ? '#e8f5e9' : product.sample_support === 'paid' ? '#fff8ec' : '#e8f0ff',
                  color: product.sample_support === 'free' ? '#1b5e20' : product.sample_support === 'paid' ? '#7c4a00' : '#1a237e',
                  border: `1px solid ${product.sample_support === 'free' ? '#a5d6a7' : product.sample_support === 'paid' ? '#f2b866' : '#90caf9'}`
                }}>
                🎁 {SAMPLE_SUPPORT_LABELS[product.sample_support]}
              </span>
            )}
            {product.brand_handles_shipping && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{
                  background: product.brand_handles_shipping === 'free' ? '#e0f2f1' : '#fff3e0',
                  color: product.brand_handles_shipping === 'free' ? '#004d40' : '#7c4a00',
                  border: `1px solid ${product.brand_handles_shipping === 'free' ? '#80cbc4' : '#ffcc80'}`
                }}>
                🚚 {BRAND_SHIPPING_LABELS[product.brand_handles_shipping]}
              </span>
            )}
            {product.brand_handles_cs && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{background:'#f3e5f5', color:'#4a148c', border:'1px solid #ce93d8'}}>
                💬 CS 본사 전담
              </span>
            )}
            {product.free_shipping_threshold && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{background:'#e0f7fa', color:'#006064', border:'1px solid #80deea'}}>
                🚚 {formatPrice(product.free_shipping_threshold)} 이상 무료배송
              </span>
            )}
          </div>
        )}

        {/* 기능 설명 */}
        {product.key_benefit && (
          <p className="text-sm leading-relaxed rounded-lg px-3 py-2.5 font-medium line-clamp-3" style={{background:'#111111', color:'#ffffff', wordBreak:'keep-all'}}>
            {product.key_benefit}
          </p>
        )}

        {/* 가격 & 할인율 */}
        <div className="flex flex-col gap-1">
          {product.store_price && (
            <p className="text-sm line-through" style={{color:'#8a9e96'}}>
              스토어가 {formatPrice(product.store_price)}
            </p>
          )}
          {product.options && product.options.length > 0 ? (
            <div className="flex flex-col gap-1">
              {product.options.map((opt, i) => {
                const optDiscount = opt.store_price ? Math.round((1 - opt.price / opt.store_price) * 100) : null
                return (
                  <div key={i} className="rounded-lg px-2.5 py-1.5" style={{background:'#f9f7f0'}}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium" style={{color:'#4d5f55'}}>{opt.name || `옵션 ${i + 1}`}</span>
                      <div className="flex items-center gap-1.5">
                        {optDiscount !== null && optDiscount > 0 && (
                          <span className="text-xs font-bold px-1.5 py-0.5 rounded-full" style={{background:'#fee3e3', color:'#c0392b'}}>{optDiscount}%</span>
                        )}
                        <span className="text-sm font-bold" style={{color:'#183328'}}>{formatPrice(opt.price)}</span>
                      </div>
                    </div>
                    {opt.store_price && (
                      <p className="text-xs line-through mt-0.5" style={{color:'#b0b8b4'}}>정상가 {formatPrice(opt.store_price)}</p>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              {product.group_price && (
                <p className="text-lg font-bold" style={{color:'#183328'}}>
                  공구가 {formatPrice(product.group_price)}
                </p>
              )}
              {discount !== null && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{background:'#fee3e3', color:'#c0392b'}}>
                  {discount}% 할인
                </span>
              )}
            </div>
          )}
        </div>

        {/* 버튼 영역 */}
        <div className="flex flex-col gap-2 mt-auto">
          {/* 스토어 링크 */}
          {product.sale_url && (
            <a
              href={product.sale_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 text-sm font-bold py-2.5 rounded-btn text-white transition-opacity hover:opacity-90"
              style={{background:'linear-gradient(135deg, #03C75A 0%, #2DB400 100%)'}}
            >
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-sm text-xs font-black" style={{background:'white', color:'#03C75A', fontSize:'10px', lineHeight:'1'}}>N</span>
              네이버 스토어 상세내역
            </a>
          )}
          {/* 공구 협업하기 */}
          {product.status === 'closed' ? (
            <span className="text-center text-sm font-bold py-2.5 rounded-btn cursor-default"
              style={{background:'#e8e8e8', color:'#999'}}>
              공구 종료
            </span>
          ) : (
            <a
              href={dmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-bold py-2.5 rounded-btn transition-opacity hover:opacity-90"
              style={{background:'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color:'white'}}
            >
              공구 협업하기 (DM 문의)
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
