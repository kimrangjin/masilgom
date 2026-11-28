'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { SOURCE_STATUSES, SourceStatus } from '@/lib/types'

interface ProductFormProps {
  onSuccess: () => void
}

export default function ProductForm({ onSuccess }: ProductFormProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<SourceStatus>('수요 조사 중')
  const [displayOrder, setDisplayOrder] = useState(0)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setError('이미지 파일은 5MB 이하만 업로드할 수 있습니다.')
      return
    }
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      let image_url: string | null = null

      if (imageFile) {
        const supabase = createClient()
        const fileName = `${Date.now()}-${imageFile.name.replace(/[^a-zA-Z0-9.]/g, '_')}`
        const BUCKET = process.env.NEXT_PUBLIC_STORAGE_BUCKET || 'product-images'
        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(fileName, imageFile)

        if (uploadError) throw new Error('이미지 업로드 실패: ' + uploadError.message)

        const { data: urlData } = supabase.storage
          .from(BUCKET)
          .getPublicUrl(fileName)

        image_url = urlData.publicUrl
      }

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, image_url, status, display_order: displayOrder }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || '상품 등록 실패')
      }

      setName('')
      setDescription('')
      setStatus('수요 조사 중')
      setDisplayOrder(0)
      setImageFile(null)
      setImagePreview(null)
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-gray-100 rounded-2xl p-6">
      <h2 className="text-lg font-bold text-text-main mb-5">상품 추가</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-text-main mb-1.5">
            상품명 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="상품명을 입력하세요"
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-text-main mb-1.5">설명</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="상품 설명을 입력하세요"
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-main mb-1.5">소싱 상태</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as SourceStatus)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green"
          >
            {SOURCE_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-main mb-1.5">노출 순서</label>
          <input
            type="number"
            value={displayOrder}
            onChange={(e) => setDisplayOrder(Number(e.target.value))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green"
            min={0}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-text-main mb-1.5">대표 이미지</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-green file:text-white hover:file:bg-green-dark"
          />
          {imagePreview && (
            <div className="mt-2 relative w-32 h-24 rounded-lg overflow-hidden border border-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagePreview} alt="미리보기" className="object-cover w-full h-full" />
            </div>
          )}
        </div>
      </div>

      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-5 bg-green hover:bg-green-dark text-white font-medium px-6 py-2.5 rounded-lg transition-colors disabled:opacity-50"
      >
        {isLoading ? '등록 중...' : '상품 등록'}
      </button>
    </form>
  )
}
