'use client'

import { useState } from 'react'

type Step = 'form' | 'success'

export default function EventEntryForm({
  eventId,
  productName,
}: {
  eventId?: string
  productName?: string
}) {
  const [step, setStep] = useState<Step>('form')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    order_number: '',
    kakao_code: '',
    agreed: false,
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim() || !form.phone.trim() || !form.order_number.trim() || !form.kakao_code.trim()) {
      setError('모든 항목을 입력해 주세요.')
      return
    }
    if (!form.agreed) {
      setError('개인정보 수집·이용에 동의해 주세요.')
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch('/api/event/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, event_id: eventId || null }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || '오류가 발생했습니다.')
      } else {
        setStep('success')
      }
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
        <p className="text-sm" style={{ color: '#4d5f55' }}>
          {productName ? `${productName} 공구 ` : ''}구매인증 이벤트 참여가 접수되었습니다.<br />
          추첨 결과는 마실곰 카카오채널로 안내해 드립니다.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          이름 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="홍길동"
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          휴대폰 번호 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="010-0000-0000"
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          브랜드사 주문번호 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="text"
          name="order_number"
          value={form.order_number}
          onChange={handleChange}
          placeholder="주문 완료 후 발급된 주문번호"
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          카카오톡 채널 인증코드 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="text"
          name="kakao_code"
          value={form.kakao_code}
          onChange={handleChange}
          placeholder="인증코드 입력"
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
        <p className="mt-2 text-xs leading-relaxed rounded-xl px-3 py-2.5" style={{ background: '#fff8ec', color: '#4d5f55', border: '1px solid #eadcc2' }}>
          💬 처음 카톡 채널 친구 추가 시 웰컴메시지로 코드가 발송됩니다.<br />
          이미 친구이신 분은 <strong>마실곰 카카오채널 알림 메시지(또는 채널 소식)</strong>에서 이번 공구 코드를 확인해 주세요!
        </p>
      </div>

      <div className="rounded-xl p-4" style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
        <p className="text-xs leading-relaxed mb-3" style={{ color: '#4d5f55' }}>
          <strong style={{ color: '#183328' }}>개인정보 수집·이용 안내</strong><br />
          · 수집 목적: 이벤트 추첨 및 경품 발송<br />
          · 수집 항목: 이름, 연락처, 주문번호<br />
          · 동의 거부 시 이벤트 참여가 불가합니다.
        </p>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            name="agreed"
            checked={form.agreed}
            onChange={handleChange}
            className="w-4 h-4 rounded accent-amber-500"
          />
          <span className="text-sm font-bold" style={{ color: '#183328' }}>
            개인정보 수집·이용에 동의합니다 <span style={{ color: '#e8a33d' }}>*</span>
          </span>
        </label>
      </div>

      {error && (
        <p className="text-sm text-center rounded-xl px-4 py-3" style={{ background: '#fff0f0', color: '#e53e3e', border: '1px solid #fed7d7' }}>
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