'use client'

import { useState } from 'react'
import Link from 'next/link'

interface ProductRow {
  category: string
  product_name: string
  features: string
  consumer_price: string
  sale_price: string
  payment_link: string
  delivery_fee: string
  tax_type: string
  commission: string
}

const emptyRow = (): ProductRow => ({
  category: '', product_name: '', features: '', consumer_price: '',
  sale_price: '', payment_link: '', delivery_fee: '무료배송', tax_type: '과세', commission: '',
})

const inputCls = "w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-700 bg-white"
const borderStyle = { borderColor: '#eadcc2' }
const labelCls = "block text-sm font-bold mb-1.5"
const sectionTitleCls = "text-base font-bold mb-4 pb-2 border-b"

export default function ProposePage() {
  const [form, setForm] = useState({
    company_name: '', business_number: '', representative: '',
    manager_name: '', business_type: '', phone: '', email: '',
    store_link: '',
    delivery_schedule: '', courier: '', delivery_fee: '',
    jeju_fee: '', return_fee: '', combined_delivery: '',
    product_info_notice: '', shipping_lead_time: '',
    cs_contact: '', warehouse_address: '', sample_available: '',
  })
  const [products, setProducts] = useState<ProductRow[]>([emptyRow()])
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const setProduct = (i: number, k: keyof ProductRow, v: string) => {
    setProducts(ps => ps.map((p, idx) => idx === i ? { ...p, [k]: v } : p))
  }

  const addRow = () => setProducts(ps => [...ps, emptyRow()])
  const removeRow = (i: number) => setProducts(ps => ps.filter((_, idx) => idx !== i))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.company_name.trim() || !form.email.trim()) {
      setError('상호명과 이메일은 필수입니다.')
      return
    }
    setIsLoading(true)
    try {
      const res = await fetch('/api/propose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, products }),
      })
      if (!res.ok) {
        const d = await res.json()
        throw new Error(d.error || '제출에 실패했습니다.')
      }
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#fff8ec' }}>
        <div className="text-center px-6 py-16 max-w-md">
          <div className="text-5xl mb-6">🎉</div>
          <h1 className="text-2xl font-bold mb-3" style={{ color: '#183328' }}>제안서가 접수되었습니다!</h1>
          <p className="text-sm mb-8" style={{ color: '#4d5f55' }}>
            마실곰 담당자가 검토 후 연락드리겠습니다.<br />
            제출하신 이메일로 확인 메일이 발송됩니다.
          </p>
          <Link href="/" className="inline-block font-bold px-6 py-3 rounded-full text-white" style={{ background: '#183328' }}>
            메인으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: '#fff8ec' }}>
      {/* 헤더 */}
      <div style={{ background: '#183328' }} className="py-10 px-6">
        <div className="max-w-3xl mx-auto">
          <Link href="/" className="text-xs font-bold tracking-widest uppercase mb-3 block" style={{ color: '#f2b866' }}>
            ← 마실곰으로 돌아가기
          </Link>
          <h1 className="text-3xl text-white mb-2">브랜드·제조사 공구 제안</h1>
          <p className="text-sm" style={{ color: '#8aad9d' }}>마실곰과 함께 SNS 공동구매를 진행해 보세요.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto px-6 py-10 space-y-10">

        {/* 업체 정보 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid #eadcc2' }}>
          <h2 className={sectionTitleCls} style={{ color: '#183328', borderColor: '#eadcc2' }}>업체 정보</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>상호명 <span className="text-red-500">*</span></label>
              <input className={inputCls} style={borderStyle} value={form.company_name}
                onChange={e => set('company_name', e.target.value)} placeholder="회사/브랜드명" required />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>사업자등록번호</label>
              <input className={inputCls} style={borderStyle} value={form.business_number}
                onChange={e => set('business_number', e.target.value)} placeholder="000-00-00000" />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>대표자</label>
              <input className={inputCls} style={borderStyle} value={form.representative}
                onChange={e => set('representative', e.target.value)} />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>담당자명</label>
              <input className={inputCls} style={borderStyle} value={form.manager_name}
                onChange={e => set('manager_name', e.target.value)} />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>사업자구분</label>
              <select className={inputCls} style={borderStyle} value={form.business_type}
                onChange={e => set('business_type', e.target.value)}>
                <option value="">선택</option>
                <option value="개인">개인</option>
                <option value="법인">법인</option>
                <option value="개인사업자">개인사업자</option>
              </select>
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>연락처</label>
              <input className={inputCls} style={borderStyle} value={form.phone}
                onChange={e => set('phone', e.target.value)} placeholder="010-0000-0000" />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} style={{ color: '#183328' }}>이메일 <span className="text-red-500">*</span></label>
              <input type="email" className={inputCls} style={borderStyle} value={form.email}
                onChange={e => set('email', e.target.value)} placeholder="example@company.com" required />
            </div>
          </div>
        </section>

        {/* 상품 정보 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid #eadcc2' }}>
          <h2 className={sectionTitleCls} style={{ color: '#183328', borderColor: '#eadcc2' }}>상품 정보</h2>
          <div className="space-y-6">
            {products.map((p, i) => (
              <div key={i} className="rounded-xl p-4 relative" style={{ background: '#fff8ec', border: '1px solid #eadcc2' }}>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold" style={{ color: '#e8a33d' }}>상품 {i + 1}</span>
                  {products.length > 1 && (
                    <button type="button" onClick={() => removeRow(i)}
                      className="text-xs" style={{ color: '#8a9e96' }}>삭제</button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>카테고리</label>
                    <input className={inputCls} style={borderStyle} value={p.category}
                      onChange={e => setProduct(i, 'category', e.target.value)} placeholder="예: 식품, 생활용품" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>상품명</label>
                    <input className={inputCls} style={borderStyle} value={p.product_name}
                      onChange={e => setProduct(i, 'product_name', e.target.value)} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>기능 / 사용 용도</label>
                    <input className={inputCls} style={borderStyle} value={p.features}
                      onChange={e => setProduct(i, 'features', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>소비자가</label>
                    <input className={inputCls} style={borderStyle} value={p.consumer_price}
                      onChange={e => setProduct(i, 'consumer_price', e.target.value)} placeholder="예: 29,000원" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>공구판매가</label>
                    <input className={inputCls} style={borderStyle} value={p.sale_price}
                      onChange={e => setProduct(i, 'sale_price', e.target.value)} placeholder="예: 22,000원" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>공급가 or 채널 수수료</label>
                    <input className={inputCls} style={borderStyle} value={p.commission}
                      onChange={e => setProduct(i, 'commission', e.target.value)} placeholder="예: 18,000원 / 20%" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>결제링크 (제조사/벤더사 택)</label>
                    <input className={inputCls} style={borderStyle} value={p.payment_link}
                      onChange={e => setProduct(i, 'payment_link', e.target.value)} placeholder="https://" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>택배비</label>
                    <select className={inputCls} style={borderStyle} value={p.delivery_fee}
                      onChange={e => setProduct(i, 'delivery_fee', e.target.value)}>
                      <option value="무료배송">무료배송</option>
                      <option value="유료">유료</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>과세/면세</label>
                    <select className={inputCls} style={borderStyle} value={p.tax_type}
                      onChange={e => setProduct(i, 'tax_type', e.target.value)}>
                      <option value="과세">과세</option>
                      <option value="면세">면세</option>
                      <option value="영세">영세</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
            <button type="button" onClick={addRow}
              className="w-full py-2.5 rounded-xl text-sm font-bold border-2 border-dashed transition-colors"
              style={{ borderColor: '#eadcc2', color: '#8a9e96' }}>
              + 상품 추가
            </button>
          </div>

          <div className="mt-4">
            <label className={labelCls} style={{ color: '#183328' }}>스토어 링크</label>
            <input className={inputCls} style={borderStyle} value={form.store_link}
              onChange={e => set('store_link', e.target.value)} placeholder="스마트스토어, 쿠팡, 공식몰 등 링크" />
          </div>
        </section>

        {/* 배송 정보 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid #eadcc2' }}>
          <h2 className={sectionTitleCls} style={{ color: '#183328', borderColor: '#eadcc2' }}>배송 정보</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>배송일정</label>
              <input className={inputCls} style={borderStyle} value={form.delivery_schedule}
                onChange={e => set('delivery_schedule', e.target.value)} placeholder="예: 결제 후 2~3일 내 출고" />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>택배사</label>
              <input className={inputCls} style={borderStyle} value={form.courier}
                onChange={e => set('courier', e.target.value)} placeholder="예: CJ대한통운, 로젠" />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>배송비</label>
              <input className={inputCls} style={borderStyle} value={form.delivery_fee}
                onChange={e => set('delivery_fee', e.target.value)} placeholder="예: 무료 / 3,000원 (3만원 이상 무료)" />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>제주도선료 / 도서산간 추가</label>
              <input className={inputCls} style={borderStyle} value={form.jeju_fee}
                onChange={e => set('jeju_fee', e.target.value)} placeholder="예: 3,000원 추가" />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>단순변심 배송비</label>
              <input className={inputCls} style={borderStyle} value={form.return_fee}
                onChange={e => set('return_fee', e.target.value)} placeholder="예: 왕복 6,000원" />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>합배송 가능여부</label>
              <select className={inputCls} style={borderStyle} value={form.combined_delivery}
                onChange={e => set('combined_delivery', e.target.value)}>
                <option value="">선택</option>
                <option value="가능">가능</option>
                <option value="불가">불가</option>
              </select>
            </div>
          </div>
        </section>

        {/* 기타 정보 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid #eadcc2' }}>
          <h2 className={sectionTitleCls} style={{ color: '#183328', borderColor: '#eadcc2' }}>기타 정보</h2>
          <div className="space-y-4">
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>상품정보고시</label>
              <textarea rows={3} className={`${inputCls} resize-none`} style={borderStyle}
                value={form.product_info_notice}
                onChange={e => set('product_info_notice', e.target.value)}
                placeholder="상품정보고시 내용 또는 링크" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls} style={{ color: '#183328' }}>택배 출고 소요기간</label>
                <input className={inputCls} style={borderStyle} value={form.shipping_lead_time}
                  onChange={e => set('shipping_lead_time', e.target.value)} placeholder="예: 주문 후 2영업일" />
              </div>
              <div>
                <label className={labelCls} style={{ color: '#183328' }}>CS 교환처리 연락처</label>
                <input className={inputCls} style={borderStyle} value={form.cs_contact}
                  onChange={e => set('cs_contact', e.target.value)} placeholder="이메일 또는 전화번호" />
              </div>
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>출고지 / 회수지 주소</label>
              <input className={inputCls} style={borderStyle} value={form.warehouse_address}
                onChange={e => set('warehouse_address', e.target.value)} />
            </div>
            <div>
              <label className={labelCls} style={{ color: '#183328' }}>샘플 제공 가능여부</label>
              <select className={inputCls} style={borderStyle} value={form.sample_available}
                onChange={e => set('sample_available', e.target.value)}>
                <option value="">선택</option>
                <option value="가능">가능</option>
                <option value="불가">불가</option>
                <option value="협의">협의 가능</option>
              </select>
            </div>
          </div>
        </section>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button type="submit" disabled={isLoading}
          className="w-full font-bold py-4 rounded-full text-white text-base transition-opacity disabled:opacity-50"
          style={{ background: '#183328' }}>
          {isLoading ? '제출 중...' : '제안서 제출하기'}
        </button>
      </form>
    </div>
  )
}
