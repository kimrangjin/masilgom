import Image from 'next/image'
import { Product, SAMPLE_SUPPORT_LABELS, BRAND_SHIPPING_LABELS } from '@/lib/types'
import { calcDiscount, formatPrice, calcDday } from '@/lib/utils'

interface Props {
  product: Product
}

function formatOpenDate(startDate: string | null): string {
  if (!startDate) return '오픈 예정'
  const d = new Date(startDate)
  return `${d.getMonth() + 1}월 ${d.getDate()}일 오픈 예정`
}

export default function GroupBuyCard({ product }: Props) {
  const discount = calcDiscount(product.store_price, product.group_price)
  const dday = calcDday(product.end_date)
  const isUpcoming = product.status === 'upcoming'
  const isLive = product.status === 'live'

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
        {/* 공구 임박 예정 배지 (upcoming) */}
        {isUpcoming && (
          <span className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{background:'#f2b866', color:'#183328'}}>
            🔔 공구 곧 임박
          </span>
        )}
        {/* D-day 배지 (live) */}
        {!isUpcoming && dday && dday !== '종료' && (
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
        {product.sales_record && (
          <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-1" style={{background:'#fff8ec', color:'#183328', border:'1px solid #eadcc2'}}>
            #{product.sales_record}
          </span>
        )}
        <p className="font-bold text-base leading-snug mb-1 line-clamp-2" style={{color:'#183328', wordBreak:'keep-all'}}>{product.name}</p>

        {/* 서비스 태그 */}
        {(product.sample_support || product.brand_handles_shipping || product.brand_handles_cs || product.free_shipping_threshold) && (
          <div className="flex flex-wrap gap-1.5 mb-2">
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

        {product.promo_text && (
          <p className="text-sm font-semibold mb-1" style={{color:'#183328', wordBreak:'keep-all'}}>{product.promo_text}</p>
        )}
        {product.key_benefit && (
          <p className="text-sm mb-3 rounded-lg px-3 py-2.5 leading-relaxed font-medium line-clamp-3" style={{background:'#111111', color:'#ffffff', wordBreak:'keep-all'}}>{product.key_benefit}</p>
        )}

        {/* 가격 */}
        <div className="mt-auto">
          {product.store_price && (
            <p className="text-base line-through mb-0.5" style={{color:'#8a9e96'}}>
              스토어가 {formatPrice(product.store_price)}
            </p>
          )}
          {product.options && product.options.length > 0 ? (
            <div className="flex flex-col gap-1 mb-3">
              {product.options.map((opt, i) => {
                const optDiscount = opt.store_price ? Math.round((1 - opt.price / opt.store_price) * 100) : null
                return (
                  <div key={i} className="rounded-lg px-3 py-2" style={{background:'#f9f7f0'}}>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium" style={{color:'#4d5f55'}}>{opt.name || `옵션 ${i + 1}`}</span>
                      <div className="flex items-center gap-1.5">
                        {optDiscount !== null && optDiscount > 0 && (
                          <span className="text-xs font-bold px-1.5 py-0.5 rounded-full" style={{background:'#fee3e3', color:'#c0392b'}}>{optDiscount}%</span>
                        )}
                        <span className="text-base font-bold" style={{color:'#183328'}}>{formatPrice(opt.price)}</span>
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
            <div className="flex items-center gap-2 flex-wrap mb-3">
              {product.group_price && (
                <p className="text-xl md:text-2xl font-bold" style={{color:'#183328'}}>
                  공구가 {formatPrice(product.group_price)}
                </p>
              )}
              {discount !== null && (
                <span className="text-sm font-bold px-2.5 py-0.5 rounded-full" style={{background:'#fee3e3', color:'#c0392b'}}>
                  {discount}% 할인
                </span>
              )}
            </div>
          )}

          {/* 네이버 스토어 상세내역 */}
          {product.sale_url && (
            <a
              href={product.sale_url}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center justify-center gap-1.5 text-sm font-bold py-2.5 rounded-btn text-white transition-opacity hover:opacity-90'
              style={{background:'linear-gradient(135deg, #03C75A 0%, #2DB400 100%)'}}
            >
              <span className='inline-flex items-center justify-center w-4 h-4 rounded-sm text-xs font-black' style={{background:'white', color:'#03C75A', fontSize:'10px', lineHeight:1}}>N</span>
              네이버 스토어 상세내역
            </a>
          )}
          {/* 버튼: live면 구매 링크, upcoming이면 오픈 예정 */}
          {isLive && product.payment_url ? (
            <a
              href={product.payment_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-sm font-bold py-2.5 rounded-btn text-white transition-opacity hover:opacity-90"
              style={{background:'#183328'}}
            >
              공구가로 구매하기
            </a>
          ) : isUpcoming ? (
            <div
              className="block text-center text-sm font-bold py-2.5 rounded-btn"
              style={{background:'#f3ede2', color:'#8a9e96', cursor:'default'}}
            >
              {formatOpenDate(product.start_date)}
            </div>
          ) : product.payment_url ? (
            <a
              href={product.payment_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-sm font-bold py-2.5 rounded-btn text-white transition-opacity hover:opacity-90"
              style={{background:'#183328'}}
            >
              공구가로 구매하기
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}
