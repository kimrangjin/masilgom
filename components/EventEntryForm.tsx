'use client'

import { useState } from 'react'

const INSTA_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/masilgom_market/'

type Step = 'form' | 'success'

export default function EventEntryForm({
  eventId,
  productName,
}: {
  eventId?: string
  productName?: string
}) {
  const [step, setStep] = useState<Step>('form')
  const [form, setForm] = useState({ instagram_handle: '', order_number: '', agreed: false })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const handle = form.instagram_handle.replace(/^@/, '').trim()
    if (!handle || !form.order_number.trim()) {
      setError('모든 항목을 입력해 주세요.')
      return
    }
    if (!form.agreed) {
      setError('참여 동의를 체크해 주세요.')
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch('/api/event/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instagram_handle: handle,
          order_number: form.order_number.trim(),
          agreed: form.agreed,
          event_id: eventId || null,
        }),
      })
      const data = await res.json()
      if (!res.ok) setError(data.error || '오류가 발생했습니다.')
      else setStep('success')
    } catch {
      setError('네트워크 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  if (step === 'success') {
    return (
      <div className="text-center py-10">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-xl font-bold mb-2" style={{ color: '#183328' }}>참여 완료!</h2>
        <p className="text-sm leading-relaxed" style={{ color: '#4d5f55' }}>
          {productName ? `${productName} 공구 ` : ''}구매인증 이벤트 참여가 접수되었습니다.<br />
          당첨 시 마실곰 인스타그램에서 1:1 DM으로 연락드립니다 🐻
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      {/* STEP 1: 인스타 팔로우 */}
      <div>
        <p className="text-xs font-bold mb-2 tracking-wide uppercase" style={{ color: '#8a9e96' }}>Step 1 · 팔로우</p>
        <a
          href={INSTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-xl transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(90deg,#f9ce34,#ee2a7b,#6228d7)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="flex-shrink-0">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
          </svg>
          <div className="flex flex-col leading-tight">
            <span className="text-xs text-white/80">팔로우하고 공구 소식 받기</span>
            <span className="text-sm font-bold text-white">마실곰 인스타그램 팔로우 →</span>
          </div>
        </a>
      </div>

      {/* STEP 2: 계정명 입력 */}
      <div>
        <p className="text-xs font-bold mb-2 tracking-wide uppercase" style={{ color: '#8a9e96' }}>Step 2 · 계정명 입력</p>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          인스타그램 계정명 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold pointer-events-none" style={{ color: '#8a9e96' }}>@</span>
          <input
            type="text"
            name="instagram_handle"
            value={form.instagram_handle}
            onChange={handleChange}
            placeholder="계정명 입력 (@ 제외)"
            className="w-full border rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:ring-2"
            style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
            autoComplete="off"
            required
          />
        </div>
      </div>

      {/* STEP 3: 주문번호 */}
      <div>
        <p className="text-xs font-bold mb-2 tracking-wide uppercase" style={{ color: '#8a9e96' }}>Step 3 · 주문번호</p>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          결제 주문번호 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="text"
          name="order_number"
          value={form.order_number}
          onChange={handleChange}
          placeholder="결제 완료 후 발급된 주문번호"
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
      </div>

      {/* 당첨 안내 */}
      <div className="flex items-start gap-3 rounded-xl px-4 py-3.5"
        style={{ background: 'linear-gradient(135deg,#fffbf0,#fff9ed)', border: '1.5px solid #f2b866' }}>
        <span className="text-lg flex-shrink-0">📩</span>
        <p className="text-xs leading-relaxed" style={{ color: '#7a6a4a' }}>
          <strong style={{ color: '#183328' }}>당첨 시 인스타그램 1:1 DM으로 쿠폰 지급</strong><br />
          마실곰 인스타그램 계정(@masilgom_market)에서 직접 DM으로 당첨 쿠폰을 발송해 드립니다. DM 수신 설정을 열어두세요!
        </p>
      </div>

      {/* 참여 동의 */}
      <div className="rounded-xl p-4" style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
        <label className="flex items-start gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            name="agreed"
            checked={form.agreed}
            onChange={handleChange}
            className="w-4 h-4 mt-0.5 rounded accent-amber-500 flex-shrink-0"
          />
          <span className="text-sm leading-relaxed" style={{ color: '#4d5f55' }}>
            이벤트 당첨 확인 목적으로 인스타그램 계정명을 활용하는 것에 동의합니다.{' '}
            <span style={{ color: '#e8a33d' }}>*</span>
          </span>
        </label>
      </div>

      {error && (
        <p className="text-sm text-center rounded-xl px-4 py-3"
          style={{ background: '#fff0f0', color: '#e53e3e', border: '1px solid #fed7d7' }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading || !form.agreed}
        className="w-full py-3.5 rounded-xl font-bold text-sm transition-opacity disabled:opacity-40"
        style={{ background: '#183328', color: '#f2b866' }}
      >
        {isLoading ? '제출 중...' : '구매인증 참여하기'}
      </button>
    </form>
  )
}
