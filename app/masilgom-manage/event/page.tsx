'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

interface EventItem {
  id: string
  product_name: string
  product_image_url: string | null
  prize_description: string
  prize_image_url: string | null
  winner_count: number
  is_active: boolean
  status: string
  created_at: string
  start_date?: string | null
  end_date?: string | null
  prizes?: Array<{ description: string; count: number; image_url?: string | null }>
}

type UploadTarget = 'create_product' | 'create_prize' | 'edit_product' | 'edit_prize'


export default function AdminEventsPage() {
  const router = useRouter()
  const createProductRef = useRef<HTMLInputElement>(null)
  const createPrizeRef = useRef<HTMLInputElement>(null)
  const editProductRef = useRef<HTMLInputElement>(null)
  const editPrizeRef = useRef<HTMLInputElement>(null)
  const currentPrizeIdxRef = useRef<number>(0)

  const [events, setEvents] = useState<EventItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [msg, setMsg] = useState('')
  const [isUploading, setIsUploading] = useState<UploadTarget | null>(null)
  const [showCreate, setShowCreate] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null)

  interface PrizeTier { description: string; count: number; image_url: string; preview: string }
  const [form, setForm] = useState({ product_name: '', product_image_url: '', start_date: '', end_date: '' })
  const [prizes, setPrizes] = useState<PrizeTier[]>([{ description: '', count: 1, image_url: '', preview: '' }])
  const [createProductPreview, setCreateProductPreview] = useState('')

  const [editForm, setEditForm] = useState({ product_name: '', product_image_url: '', start_date: '', end_date: '' })
  const [editPrizes, setEditPrizes] = useState<PrizeTier[]>([{ description: '', count: 1, image_url: '', preview: '' }])
  const [editProductPreview, setEditProductPreview] = useState('')
  const currentEditPrizeIdxRef = useRef<number>(0)

  const toast = (text: string) => { setMsg(text); setTimeout(() => setMsg(''), 3500) }

  const fetchEvents = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/admin/events')
      if (res.status === 401) { router.push('/masilgom-manage'); return }
      const data = await res.json()
      setEvents(Array.isArray(data) ? data : [])
    } finally { setIsLoading(false) }
  }, [router])

  useEffect(() => { fetchEvents() }, [fetchEvents])

  const uploadImage = async (file: File, target: UploadTarget) => {
    setIsUploading(target)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/admin/events/upload', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) { toast(data.error); return }
      const url: string = data.url
      if (target === 'create_product') { setForm(p => ({ ...p, product_image_url: url })); setCreateProductPreview(url) }
      if (target === 'create_prize') {
        const idx = currentPrizeIdxRef.current
        setPrizes(prev => prev.map((p, i) => i === idx ? { ...p, image_url: url, preview: url } : p))
      }
      if (target === 'edit_product') { setEditForm(p => ({ ...p, product_image_url: url })); setEditProductPreview(url) }
      if (target === 'edit_prize') {
        const idx = currentEditPrizeIdxRef.current
        setEditPrizes(prev => prev.map((p, i) => i === idx ? { ...p, image_url: url, preview: url } : p))
      }
      toast('이미지 업로드 완료!')
    } finally { setIsUploading(null) }
  }

  const handleFile = (target: UploadTarget) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) uploadImage(file, target)
    e.target.value = ''
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.product_name.trim()) return
    if (prizes.some(p => !p.description.trim())) { toast('경품 내역을 모두 입력해 주세요.'); return }
    setIsCreating(true)
    try {
      const body = {
        product_name: form.product_name,
        product_image_url: form.product_image_url,
        start_date: form.start_date ? new Date(form.start_date + 'T00:00:00+09:00').toISOString() : null,
        end_date: form.end_date ? new Date(form.end_date + 'T23:59:59+09:00').toISOString() : null,
        prizes: prizes.map(p => ({ description: p.description, count: Number(p.count), image_url: p.image_url || null })),
      }
      const res = await fetch('/api/admin/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const data = await res.json()
      if (res.ok) {
        toast('이벤트 생성 완료!')
        setForm({ product_name: '', product_image_url: '', start_date: '', end_date: '' })
        setPrizes([{ description: '', count: 1, image_url: '', preview: '' }])
        setCreateProductPreview('')
        setShowCreate(false); fetchEvents()
      } else { toast(data.error) }
    } finally { setIsCreating(false) }
  }

  const handleToggleStatus = async (id: string, status: string) => {
    const next = status === 'active' ? 'completed' : 'active'
    await fetch(`/api/admin/events/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: next }) })
    setEvents(prev => prev.map(e => e.id === id ? { ...e, status: next } : e))
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`"${name}" 이벤트를 삭제하시겠습니까?\n응모 데이터도 모두 삭제됩니다.`)) return
    const res = await fetch(`/api/admin/events/${id}`, { method: 'DELETE' })
    if (res.ok) { toast('삭제 완료!'); fetchEvents() }
    else { const data = await res.json(); toast(data.error) }
  }

  const openEdit = (event: EventItem) => {
    setEditingEvent(event)
    setEditForm({
      product_name: event.product_name,
      product_image_url: event.product_image_url || '',
      start_date: event.start_date ? event.start_date.slice(0, 10) : '',
      end_date: event.end_date ? event.end_date.slice(0, 10) : '',
    })
    setEditProductPreview(event.product_image_url || '')
    if (event.prizes && event.prizes.length > 0) {
      setEditPrizes(event.prizes.map(p => ({ description: p.description, count: p.count, image_url: p.image_url || '', preview: p.image_url || '' })))
    } else {
      setEditPrizes([{ description: event.prize_description || '', count: event.winner_count || 1, image_url: event.prize_image_url || '', preview: event.prize_image_url || '' }])
    }
  }

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingEvent) return
    if (editPrizes.some(p => !p.description.trim())) { toast('경품 내역을 모두 입력해 주세요.'); return }
    setIsSaving(true)
    try {
      const body = {
        product_name: editForm.product_name,
        product_image_url: editForm.product_image_url || null,
        start_date: editForm.start_date ? new Date(editForm.start_date + 'T00:00:00+09:00').toISOString() : null,
        end_date: editForm.end_date ? new Date(editForm.end_date + 'T23:59:59+09:00').toISOString() : null,
        prizes: editPrizes.map(p => ({ description: p.description, count: Number(p.count), image_url: p.image_url || null })),
        prize_description: editPrizes[0]?.description || '',
        prize_image_url: editPrizes[0]?.image_url || null,
        winner_count: editPrizes.reduce((sum, p) => sum + Number(p.count), 0),
      }
      const res = await fetch(`/api/admin/events/${editingEvent.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      if (res.ok) { toast('수정 완료!'); setEditingEvent(null); fetchEvents() }
      else { const data = await res.json(); toast(data.error) }
    } finally { setIsSaving(false) }
  }

  const ImageUploadBox = ({ preview, target, label, hint }: { preview: string; target: UploadTarget; label: string; hint: string }) => {
    const refMap = { create_product: createProductRef, create_prize: createPrizeRef, edit_product: editProductRef, edit_prize: editPrizeRef }
    const ref = refMap[target]
    const loading = isUploading === target
    return (
      <div>
        <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>{label}</label>
        <button type="button" onClick={() => ref.current?.click()} disabled={!!isUploading} className="w-full rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-colors hover:opacity-80 disabled:opacity-40 overflow-hidden" style={{ borderColor: '#eadcc2', background: '#f9f7f0', minHeight: 100 }}>
          {preview ? (
            <div className="relative w-full" style={{ height: 100 }}>
              <Image src={preview} alt={label} fill className="object-contain p-3" sizes="300px" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" style={{ background: 'rgba(0,0,0,0.3)' }}>
                <span className="text-white text-xs font-bold">클릭하여 변경</span>
              </div>
            </div>
          ) : (
            <div className="py-5 text-center">
              <p className="text-2xl mb-1">📷</p>
              <p className="text-xs font-bold" style={{ color: '#8a9e96' }}>{loading ? '업로드 중...' : '클릭하여 업로드'}</p>
              <p className="text-xs mt-0.5" style={{ color: '#b2bdb8' }}>{hint}</p>
            </div>
          )}
        </button>
        {preview && (
          <button type="button" onClick={() => {
            if (target === 'create_product') { setCreateProductPreview(''); setForm(p => ({ ...p, product_image_url: '' })) }
            if (target === 'create_prize') { /* prize images managed in prizes state */ }
            if (target === 'edit_product') { setEditProductPreview(''); setEditForm(p => ({ ...p, product_image_url: '' })) }
            if (target === 'edit_prize') { /* prize images managed in editPrizes state */ }
          }} className="mt-1 text-xs" style={{ color: '#8a9e96' }}>✕ 제거</button>
        )}
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <input ref={createProductRef} type="file" accept="image/*" className="hidden" onChange={handleFile('create_product')} />
      <input ref={createPrizeRef} type="file" accept="image/*" className="hidden" onChange={handleFile('create_prize')} />
      <input ref={editProductRef} type="file" accept="image/*" className="hidden" onChange={handleFile('edit_product')} />
      <input ref={editPrizeRef} type="file" accept="image/*" className="hidden" onChange={handleFile('edit_prize')} />

      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div>
          <div className="flex gap-2 mb-3 flex-wrap">
            <Link href="/masilgom-manage/dashboard" className="inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-xl" style={{ background: '#fff8ec', color: '#183328', border: '1px solid #eadcc2' }}>← 대시보드</Link>
            <a href="/event" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-xl" style={{ background: '#e6f4ed', color: '#183328', border: '1px solid #b2d8c4' }}>🎁 공개 이벤트 페이지 ↗</a>
          </div>
          <h1 className="text-2xl font-bold" style={{ color: '#183328' }}>구매인증 이벤트 관리</h1>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="px-4 py-2 rounded-xl font-bold text-sm" style={{ background: '#183328', color: '#f2b866' }}>
          {showCreate ? '닫기' : '+ 이벤트 추가'}
        </button>
      </div>

      {msg && <div className="mb-4 px-4 py-3 rounded-xl text-sm font-bold" style={{ background: '#e6f4ed', color: '#183328', border: '1px solid #b2d8c4' }}>{msg}</div>}

      {showCreate && (
        <form onSubmit={handleCreate} className="rounded-2xl p-6 mb-6" style={{ background: '#fff', border: '2px solid #f2b866' }}>
          <h2 className="font-bold text-lg mb-4" style={{ color: '#183328' }}>새 이벤트 만들기</h2>
          <div className="grid gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>상품명 *</label>
                <input value={form.product_name} onChange={e => setForm(p => ({ ...p, product_name: e.target.value }))} placeholder="예: 다지기, 올리브유, 가습기" className="w-full border rounded-xl px-4 py-3 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} required />
              </div>
              <ImageUploadBox preview={createProductPreview} target="create_product" label="상품 이미지 (선택)" hint="공구 상품 사진" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>📅 응모기간</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>시작일</p>
                  <input type="date" value={form.start_date} onChange={e => setForm(p => ({ ...p, start_date: e.target.value }))} className="w-full border rounded-xl px-3 py-2 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                </div>
                <div>
                  <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>종료일 (자동추첨)</p>
                  <input type="date" value={form.end_date} onChange={e => setForm(p => ({ ...p, end_date: e.target.value }))} className="w-full border rounded-xl px-3 py-2 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold" style={{ color: '#183328' }}>🎁 경품 종류 *</label>
                <button type="button" onClick={() => setPrizes(p => [...p, { description: '', count: 1, image_url: '', preview: '' }])}
                  className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#e6f4ed', color: '#183328' }}>+ 경품 추가</button>
              </div>
              <div className="flex flex-col gap-3">
                {prizes.map((prize, idx) => (
                  <div key={idx} className="rounded-xl p-3 flex gap-3 items-start" style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
                    <div className="flex-1 grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>{idx + 1}등 경품 내역 *</p>
                        <input value={prize.description} onChange={e => setPrizes(p => p.map((x, i) => i === idx ? { ...x, description: e.target.value } : x))}
                          placeholder="예: 네이버페이 5,000원" className="w-full border rounded-lg px-3 py-2 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                      </div>
                      <div>
                        <p className="text-xs font-bold mb-1" style={{ color: '#4d5f55' }}>당첨자 수 *</p>
                        <input type="number" min={1} max={100} value={prize.count} onChange={e => setPrizes(p => p.map((x, i) => i === idx ? { ...x, count: Number(e.target.value) } : x))}
                          className="w-full border rounded-lg px-3 py-2 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <button type="button" onClick={() => { currentPrizeIdxRef.current = idx; createPrizeRef.current?.click() }}
                        className="text-xs px-2 py-1 rounded-lg border whitespace-nowrap" style={{ borderColor: '#eadcc2', color: '#4d5f55', background: '#fff' }}>
                        {prize.preview ? '이미지변경' : '이미지업로드'}
                      </button>
                      {prize.preview && <img src={prize.preview} alt="경품" className="w-10 h-10 object-contain rounded" />}
                    </div>
                    {prizes.length > 1 && (
                      <button type="button" onClick={() => setPrizes(p => p.filter((_, i) => i !== idx))}
                        className="text-xs font-bold flex-shrink-0" style={{ color: '#ef4444' }}>✕</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button type="submit" disabled={isCreating || !form.product_name} className="mt-5 w-full py-3 rounded-xl font-bold text-sm disabled:opacity-40" style={{ background: '#183328', color: '#f2b866' }}>
            {isCreating ? '생성 중...' : '이벤트 생성하기'}
          </button>
        </form>
      )}

      {editingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <form onSubmit={handleEditSubmit} className="w-full max-w-lg rounded-2xl p-6 max-h-[90vh] overflow-y-auto" style={{ background: '#fff', border: '2px solid #f2b866' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg" style={{ color: '#183328' }}>이벤트 수정</h2>
              <button type="button" onClick={() => setEditingEvent(null)} className="text-xl font-bold" style={{ color: '#8a9e96' }}>✕</button>
            </div>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>상품명 *</label>
                  <input value={editForm.product_name} onChange={e => setEditForm(p => ({ ...p, product_name: e.target.value }))} className="w-full border rounded-xl px-4 py-3 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} required />
                </div>
                <ImageUploadBox preview={editProductPreview} target="edit_product" label="상품 이미지 (선택)" hint="공구 상품 사진" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1.5" style={{ color: '#183328' }}>📅 응모기간</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>시작일</p>
                    <input type="date" value={editForm.start_date} onChange={e => setEditForm(p => ({ ...p, start_date: e.target.value }))} className="w-full border rounded-xl px-3 py-2 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                  </div>
                  <div>
                    <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>종료일 (자동추첨)</p>
                    <input type="date" value={editForm.end_date} onChange={e => setEditForm(p => ({ ...p, end_date: e.target.value }))} className="w-full border rounded-xl px-3 py-2 text-sm outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-bold" style={{ color: '#183328' }}>🎁 경품 종류 *</label>
                  <button type="button" onClick={() => setEditPrizes(p => [...p, { description: '', count: 1, image_url: '', preview: '' }])}
                    className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#e6f4ed', color: '#183328' }}>+ 경품 추가</button>
                </div>
                <div className="flex flex-col gap-3">
                  {editPrizes.map((prize, idx) => (
                    <div key={idx} className="rounded-xl p-3 flex gap-3 items-start" style={{ background: '#f9f7f0', border: '1px solid #eadcc2' }}>
                      <div className="flex-1 grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>{idx + 1}등 경품 내역 *</p>
                          <input value={prize.description} onChange={e => setEditPrizes(p => p.map((x, i) => i === idx ? { ...x, description: e.target.value } : x))}
                            placeholder="예: 네이버페이 5,000원" className="w-full border rounded-lg px-3 py-2 text-xs outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                        </div>
                        <div>
                          <p className="text-xs mb-1" style={{ color: '#8a9e96' }}>당첨자 수 *</p>
                          <input type="number" min={1} max={100} value={prize.count} onChange={e => setEditPrizes(p => p.map((x, i) => i === idx ? { ...x, count: Number(e.target.value) } : x))}
                            className="w-full border rounded-lg px-3 py-2 text-xs outline-none" style={{ borderColor: '#eadcc2', color: '#183328' }} />
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-1 flex-shrink-0">
                        <button type="button" onClick={() => { currentEditPrizeIdxRef.current = idx; editPrizeRef.current?.click() }}
                          className="text-xs px-2 py-1 rounded-lg border" style={{ borderColor: '#eadcc2', color: '#4d5f55', background: '#fff' }}>
                          {prize.preview ? (
                            <span className="flex items-center gap-1">
                              <span className="inline-block w-8 h-8 relative"><img src={prize.preview} alt="" className="w-full h-full object-contain rounded" /></span>
                              변경
                            </span>
                          ) : '이미지업로드'}
                        </button>
                        {prize.preview && (
                          <button type="button" onClick={() => setEditPrizes(p => p.map((x, i) => i === idx ? { ...x, image_url: '', preview: '' } : x))}
                            className="text-xs" style={{ color: '#8a9e96' }}>✕ 제거</button>
                        )}
                      </div>
                      {editPrizes.length > 1 && (
                        <button type="button" onClick={() => setEditPrizes(p => p.filter((_, i) => i !== idx))}
                          className="text-xs font-bold flex-shrink-0" style={{ color: '#ef4444' }}>✕</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button type="button" onClick={() => setEditingEvent(null)} className="flex-1 py-3 rounded-xl font-bold text-sm border" style={{ borderColor: '#eadcc2', color: '#8a9e96' }}>취소</button>
              <button type="submit" disabled={isSaving} className="flex-1 py-3 rounded-xl font-bold text-sm disabled:opacity-40" style={{ background: '#183328', color: '#f2b866' }}>
                {isSaving ? '저장 중...' : '저장하기'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #eadcc2' }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: '#eadcc2', background: '#f9f7f0' }}>
          <h2 className="font-bold" style={{ color: '#183328' }}>이벤트 목록 ({events.length}개)</h2>
        </div>
        {isLoading ? (
          <div className="text-center py-12" style={{ color: '#8a9e96' }}>불러오는 중...</div>
        ) : events.length === 0 ? (
          <div className="text-center py-12" style={{ color: '#8a9e96' }}>이벤트가 없습니다. 위에서 추가해 주세요.</div>
        ) : (
          <div className="divide-y" style={{ borderColor: '#f0ebe0' }}>
            {events.map(event => (
              <div key={event.id} className="flex items-center gap-4 px-6 py-4">
                {event.product_image_url ? (
                  <div className="relative flex-shrink-0 rounded-xl overflow-hidden" style={{ width: 56, height: 56, background: '#f9f7f0' }}>
                    <Image src={event.product_image_url} alt={event.product_name} fill className="object-cover" sizes="56px" />
                  </div>
                ) : (
                  <div className="flex-shrink-0 rounded-xl flex items-center justify-center text-2xl" style={{ width: 56, height: 56, background: '#f9f7f0' }}>🛍️</div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-bold" style={{ color: '#183328' }}>{event.product_name} 공구</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {event.prize_image_url && (
                      <div className="relative flex-shrink-0 rounded overflow-hidden" style={{ width: 20, height: 20, background: '#f9f7f0' }}>
                        <Image src={event.prize_image_url} alt="경품" fill className="object-contain" sizes="20px" />
                      </div>
                    )}
                    <p className="text-sm" style={{ color: '#4d5f55' }}>{event.prize_description} × {event.winner_count}명</p>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: '#8a9e96' }}>{new Date(event.created_at).toLocaleDateString('ko-KR')}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap justify-end">
                  <button onClick={() => handleToggleStatus(event.id, event.status ?? (event.is_active ? 'active' : 'hidden'))}
                    className="text-xs px-3 py-1.5 rounded-full font-bold border"
                    style={(event.status ?? (event.is_active ? 'active' : 'hidden')) === 'active'
                      ? { background: '#e6f4ed', color: '#24493a', borderColor: '#b2d8c4' }
                      : { background: '#fff3cd', color: '#7d5a00', borderColor: '#f2b866' }}>
                    {(event.status ?? (event.is_active ? 'active' : 'hidden')) === 'active' ? '진행 중' : '진행 완료'}
                  </button>
                  <button onClick={() => openEdit(event)} className="text-xs px-3 py-1.5 rounded-xl font-bold border" style={{ borderColor: '#f2b866', color: '#183328', background: '#fff8ec' }}>수정</button>
                  <Link href={`/masilgom-manage/event/${event.id}`} className="text-xs px-3 py-1.5 rounded-xl font-bold border" style={{ borderColor: '#183328', color: '#183328' }}>관리 →</Link>
                  <button onClick={() => handleDelete(event.id, event.product_name)} className="text-xs px-3 py-1.5 rounded-xl font-bold border" style={{ borderColor: '#fca5a5', color: '#ef4444', background: '#fff5f5' }}>삭제</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}