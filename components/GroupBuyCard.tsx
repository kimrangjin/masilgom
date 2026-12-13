'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { calcDiscount, formatPrice } from '@/lib/utils'

function formatDateRange(start: string | null, end: string | null) {
  const fmt = (d: string) => {
    const dt = new Date(d)
    return `${dt.getMonth() + 1}/${dt.getDate()}`
  }
  if (start && end) return `${fmt(start)} ~ ${fmt(end)}`
  if (end) return `~ ${fmt(end)}`
  if (start) return `${fmt(start)} ~`
  return null
}

export default function GroupBuyCard({ product }: { product: Product }) {
  const discount = calcDiscount(product.store_price, product.group_price)
  const dateRange = formatDateRange(product.start_date, product.end_date)
  const isUpcoming = product.status === 'upcoming'
  const [showModal, setShowModal] = useState(false)

  const keyTags = product.key_benefit
    ? product.key_benefit.split(/[,/·\s]+/).map(s => s.trim()).filter(Boolean).slice(0, 4)
    : []

  return (
    <div className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-shadow overflow-hidden flex flex-col">
      {/* 이미지 */}
      <div className="relative aspect-square bg-cream">
        {product.image_url ? (
          <Image src={product.image_url} alt={product.name} fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ color: '#c8b89a' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.3"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
          </div>
        )}
        {product.category && (
          <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(255,255,255,0.92)', color: '#183328', backdropFilter: 'blur(4px)' }}>
            {product.category}
          </span>
        )}
        <div className="absolute top-3 right-3">
          {isUpcoming ? (
            <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white flex items-center gap-1"
              style={{ background: '#f97316' }}>
              ⏰ 공구 예정
            </span>
          ) : (
            <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white flex items-center gap-1"
              style={{ background: '#16a34a' }}>
              ● 공구 진행 중
            </span>
          )}
        </div>
      </div>

      {/* 콘텐츠 */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        {dateRange && (
          <p className="text-xs font-medium flex items-center gap-1" style={{ color: '#6b7280' }}>
            📅 공구 기간 {dateRange}
          </p>
        )}

        <p className="font-bold text-base leading-snug line-clamp-2" style={{ color: '#111827', wordBreak: 'keep-all' }}>
          {product.name}
        </p>

        {keyTags.length > 0 && (
          <p className="text-sm font-medium px-3 py-2.5 rounded-lg" style={{ background: '#111111', color: '#ffffff', wordBreak: 'keep-all' }}>
            {keyTags.join(' ')}
          </p>
        )}

        {/* 가격 */}
        <div className="flex flex-col gap-1 mt-1">
          {discount !== null && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full self-start"
              style={{ background: '#fee2e2', color: '#dc2626' }}>
              {discount}% 할인
            </span>
          )}
          {product.store_price && (
            <p className="text-sm line-through" style={{ color: '#9ca3af' }}>
              스토어가 {formatPrice(product.store_price)}
            </p>
          )}
          {product.group_price && (
            <p className="text-xl font-bold" style={{ color: '#111827' }}>
              공구가 {formatPrice(product.group_price)}
            </p>
          )}
        </div>

        {/* 버튼 */}
        <div className="mt-auto flex flex-col gap-2 pt-1">
          {product.reels_url && (
            isUpcoming ? (
              <button onClick={() => setShowModal(true)} className="w-full flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-btn text-white transition-opacity hover:opacity-80"
                style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', opacity: 0.55 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="white"/></svg>
                공구 셀러 릴스 보기
              </button>
            ) : (
              <a href={product.reels_url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-btn text-white transition-opacity hover:opacity-90"
                style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="white"/></svg>
                공구 셀러 릴스 보기
              </a>
            )
          )}

          {product.payment_url && (
            isUpcoming ? (
              <button onClick={() => setShowModal(true)} className="w-full flex items-center justify-center gap-2 text-sm font-bold py-3.5 rounded-btn text-white transition-opacity hover:opacity-80"
                style={{ background: '#374151' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                구매하기
              </button>
            ) : (
              <a href={product.payment_url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-bold py-3.5 rounded-btn text-white transition-all hover:brightness-110"
                style={{ background: '#111827', boxShadow: '0 2px 10px rgba(0,0,0,0.22)', letterSpacing: '0.02em' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                구매하기
              </a>
            )
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl p-7 max-w-sm w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-5">
              <div className="text-4xl mb-3">🗓️</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#183328' }}>아직 공구 오픈 전이에요!</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#4d5f55' }}>
                {dateRange
                  ? <>공구 기간 <strong style={{ color: '#183328' }}>{dateRange}</strong> 에<br />릴스 보기 및 구매가 가능합니다.</>
                  : '공구 오픈 일정을 기다려 주세요!'}
              </p>
            </div>
            <button onClick={() => setShowModal(false)}
              className="w-full text-sm font-bold py-2.5 rounded-btn transition-opacity hover:opacity-80"
              style={{ background: '#f3ede2', color: '#4d5f55' }}>
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
