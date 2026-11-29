'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Product, STATUS_LABELS, ALL_STATUSES, ProductStatus } from '@/lib/types'

interface ProductFormProps {
  onSuccess: () => void
  editProduct?: Product | null
  onCancelEdit?: () => void
}

export default function ProductForm({ onSuccess, editProduct, onCancelEdit }: ProductFormProps) {
  const isEdit = !!editProduct

  const [name, setName] = useState('')
  const [summary, setSummary] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [saleUrl, setSaleUrl] = useState('')
  const [openChatUrl, setOpenChatUrl] = useState('')
  const [status, setStatus] = useState<ProductStatus>('surveying')
  const [goalVotes, setGoalVotes] = useState(333)
  const [sortOrder, setSortOrder] = useState(0)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (editProduct) {
      setName(editProduct.name)
      setSummary(editProduct.summary || '')
      setCategory(editProduct.category || '')
      setDescription(editProduct.description || '')
      setSaleUrl(editProduct.sale_url || '')
      setOpenChatUrl((editProduct as any).open_chat_url || '')
      setStatus(editProduct.status)
      setGoalVotes(editProduct.goal_votes ?? 333)
      setSortOrder(editProduct.sort_order ?? 0)
      setImagePreview(editProduct.image_url || null)
      setImageFile(null)
    } else {
      setName(''); setSummary(''); setCategory(''); setDescription('')
      setSaleUrl(''); setOpenChatUrl(''); setStatus('surveying'); setGoalVotes(333); setSortOrder(0)
      setImagePreview(null); setImageFile(null)
    }
    setError('')
  }, [editProduct])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { setError('이미지는 5MB 이하만 가능합니다.'); return }
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      let image_url: string | null = editProduct?.image_url ?? null

      if (imageFile) {
        const supabase = createClient()
        const fileName = `${Date.now()}-${imageFile.name.replace(/[^a-zA-Z0-9.]/g, '_')}`
        const BUCKET = process.env.NEXT_PUBLIC_STORAGE_BUCKET || 'product-images'
        const { error: uploadError } = await supabase.storage.from(BUCKET).upload(fileName, imageFile)
        if (uploadError) throw new Error('이미지 업로드 실패: ' + uploadError.message)
        const { data: urlData } = supabase.storage.from(BUCKET).getPublicUrl(fileName)
        image_url = urlData.publicUrl
      }

      const payload = {
        name, summary: summary || null, category: category || null,
        description: description || null, image_url, status,
        goal_votes: goalVotes, sort_order: sortOrder,
        sale_url: saleUrl || null,
        open_chat_url: openChatUrl || null,
      }

      if (isEdit && editProduct) {
        const res = await fetch(`/api/admin/products/${editProduct.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) { const d = await res.json(); throw new Error(d.error || '수정 실패') }
        onCancelEdit?.()
      } else {
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) { const d = await res.json(); throw new Error(d.error || '등록 실패') }
        setName(''); setSummary(''); setCategory(''); setDescription('')
        setStatus('surveying'); setGoalVotes(200); setSortOrder(0)
        setImageFile(null); setImagePreview(null)
      }
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const inputCls = "w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
  const style = {borderColor:'#eadcc2'}

  return (
    <form onSubmit={handleSubmit} className="bg-white border rounded-2xl p-6" style={style}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold" style={{color:'#183328'}}>{isEdit ? '상품 수정' : '상품 추가'}</h2>
        {isEdit && <button type="button" onClick={onCancelEdit} className="text-sm" style={{color:'#8a9e96'}}>취소</button>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>상품명 <span className="text-red-500">*</span></label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="상품명" className={inputCls} style={style} required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>한 줄 설명 (카드에 표시)</label>
          <input type="text" value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="상품의 핵심 특징을 한 줄로" className={inputCls} style={style} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>카테고리 (한두 글자)</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="예: 오일, 김, 참깨" className={inputCls} style={style} maxLength={4} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>소싱 상태</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as ProductStatus)} className={inputCls} style={style}>
            {ALL_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>목표 인원</label>
          <input type="number" value={goalVotes} onChange={(e) => setGoalVotes(Number(e.target.value))} className={inputCls} style={style} min={1} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>노출 순서</label>
          <input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} className={inputCls} style={style} min={0} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>상품 링크 (선택)</label>
          <input type="url" value={saleUrl} onChange={(e) => setSaleUrl(e.target.value)} placeholder="https://..." className={inputCls} style={style} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>오픈카톡 링크 (투표 완료 시 공유)</label>
          <input type="url" value={openChatUrl} onChange={(e) => setOpenChatUrl(e.target.value)} placeholder="https://open.kakao.com/..." className={inputCls} style={style} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>상세 설명 (선택)</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className={`${inputCls} resize-none`} style={style} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>대표 이미지</label>
          <input type="file" accept="image/*" onChange={handleImageChange}
            className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-green-700 file:text-white" />
          {imagePreview && (
            <div className="mt-2 relative w-32 h-24 rounded-lg overflow-hidden border" style={{borderColor:'#eadcc2'}}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagePreview} alt="미리보기" className="object-cover w-full h-full" />
            </div>
          )}
        </div>
      </div>

      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

      <div className="mt-5 flex gap-3">
        <button type="submit" disabled={isLoading}
          className="font-medium px-6 py-2.5 rounded-lg transition-colors text-white disabled:opacity-50"
          style={{background:'#24493a'}}>
          {isLoading ? (isEdit ? '수정 중...' : '등록 중...') : (isEdit ? '수정 완료' : '상품 등록')}
        </button>
        {isEdit && (
          <button type="button" onClick={onCancelEdit}
            className="border font-medium px-6 py-2.5 rounded-lg transition-colors"
            style={{borderColor:'#eadcc2', color:'#4d5f55'}}>
            취소
          </button>
        )}
      </div>
    </form>
  )
}
