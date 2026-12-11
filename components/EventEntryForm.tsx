'use client'

import { useState } from 'react'

type Step = 'form' | 'success'

export default function EventEntryForm({ eventId, productName }: { eventId?: string; productName?: string }) {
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
      setError('紐⑤뱺 ??ぉ???낅젰??二쇱꽭??')
      return
    }
    if (!form.agreed) {
      setError('媛쒖씤?뺣낫 ?섏쭛쨌?댁슜???숈쓽??二쇱꽭??')
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch('/api/event/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || '?ㅻ쪟媛 諛쒖깮?덉뒿?덈떎.')
      } else {
        setStep('success')
      }
    } catch {
      setError('?ㅽ듃?뚰겕 ?ㅻ쪟媛 諛쒖깮?덉뒿?덈떎.')
    } finally {
      setIsLoading(false)
    }
  }

  if (step === 'success') {
    return (
      <div className="text-center py-10">
        <div className="text-5xl mb-4">?럦</div>
        <h2 className="text-xl font-bold mb-2" style={{ color: '#183328' }}>李몄뿬 ?꾨즺!</h2>
        <p className="text-sm" style={{ color: '#4d5f55' }}>
          援щℓ?몄쬆 ?대깽??李몄뿬媛 ?묒닔?섏뿀?듬땲??<br />
          異붿꺼 寃곌낵??留덉떎怨?移댁뭅?ㅼ콈?먮줈 ?덈궡???쒕┰?덈떎.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* ?대쫫 */}
      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          ?대쫫 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="?띻만??
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
      </div>

      {/* ?대???踰덊샇 */}
      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          ?대???踰덊샇 <span style={{ color: '#e8a33d' }}>*</span>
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

      {/* 釉뚮옖?쒖궗 二쇰Ц踰덊샇 */}
      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          釉뚮옖?쒖궗 二쇰Ц踰덊샇 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="text"
          name="order_number"
          value={form.order_number}
          onChange={handleChange}
          placeholder="二쇰Ц ?꾨즺 ??諛쒓툒??二쇰Ц踰덊샇"
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
      </div>

      {/* 移댁뭅?ㅽ넚 梨꾨꼸 ?몄쬆肄붾뱶 */}
      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>
          移댁뭅?ㅽ넚 梨꾨꼸 ?몄쬆肄붾뱶 <span style={{ color: '#e8a33d' }}>*</span>
        </label>
        <input
          type="text"
          name="kakao_code"
          value={form.kakao_code}
          onChange={handleChange}
          placeholder="?몄쬆肄붾뱶 ?낅젰"
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2"
          style={{ borderColor: '#eadcc2', background: '#fff', color: '#183328', '--tw-ring-color': '#f2b866' } as React.CSSProperties}
          required
        />
        <p className="mt-2 text-xs leading-relaxed rounded-xl px-3 py-2.5" style={{ background: '#fff8ec', color: '#4d5f55', border: '1px solid #eadcc2' }}>
          ?뮠 泥섏쓬 移쒓뎄 異붽? ???곗뺨硫붿떆吏濡?肄붾뱶媛 諛쒖넚?⑸땲??<br />
          ?대? 移쒓뎄?댁떊 遺꾩? 留덉떎怨?移댁뭅?ㅼ콈?먯뿉 <strong>&apos;?몄쬆肄붾뱶&apos;</strong>瑜??낅젰??二쇱꽭??
        </p>
      </div>

      {/* 媛쒖씤?뺣낫 ?숈쓽 */}
      <div className="rounded-xl p-4" style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
        <p className="text-xs leading-relaxed mb-3" style={{ color: '#4d5f55' }}>
          <strong style={{ color: '#183328' }}>媛쒖씤?뺣낫 ?섏쭛쨌?댁슜 ?덈궡</strong><br />
          쨌 ?섏쭛 紐⑹쟻: ?대깽??異붿꺼 諛?寃쏀뭹 諛쒖넚<br />
          쨌 ?섏쭛 ??ぉ: ?대쫫, ?곕씫泥? 二쇰Ц踰덊샇<br />
          쨌 ?숈쓽 嫄곕? ???대깽??李몄뿬媛 遺덇??⑸땲??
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
            媛쒖씤?뺣낫 ?섏쭛쨌?댁슜???숈쓽?⑸땲??<span style={{ color: '#e8a33d' }}>*</span>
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
        {isLoading ? '?쒖텧 以?..' : '援щℓ?몄쬆 李몄뿬?섍린'}
      </button>
    </form>
  )
}

