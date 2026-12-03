'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { calcDiscount, formatPrice } from '@/lib/utils'

interface Props {
  product: Product
  dmUrl: string
}

export default function InfluencerProductCard({ product, dmUrl }: Props) {
  const [open, setOpen] = useState(false)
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
        <p className="font-bold text-base leading-snug" style={{color:'#183328'}}>{product.name}</p>

        {/* 기능 토글 */}
        {product.key_benefit && (
          <div>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1 text-sm font-medium transition-colors"
              style={{color:'#183328'}}
            >
              <span>기능 설명</span>
              <svg
                width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                style={{transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition:'transform 0.2s'}}
              >
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
            {open && (
              <p className="mt-2 text-sm leading-relaxed rounded-lg p-3" style={{color:'#4d5f55', background:'#f9f9f9'}}>
                {product.key_benefit}
              </p>
            )}
          </div>
        )}

        {/* 가격 & 할인율 */}
        <div className="flex flex-col gap-1">
          {product.store_price && (
            <p className="text-sm line-through" style={{color:'#8a9e96'}}>
              스토어가 {formatPrice(product.store_price)}
            </p>
          )}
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
        </div>

        {/* 버튼 영역 */}
        <div className="flex flex-col gap-2 mt-auto">
          {/* 스토어 링크 */}
          {product.sale_url && (
            <a
              href={product.sale_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-bold py-2.5 rounded-btn border transition-colors hover:bg-cream"
              style={{borderColor:'#eadcc2', color:'#183328'}}
            >
              스토어 바로가기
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
