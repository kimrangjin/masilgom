'use client'

import { useEffect, useState } from 'react'
import { Product, ProductOption, STATUS_LABELS, ALL_STATUSES, ProductStatus, ProductType, SampleSupport, BrandShipping } from '@/lib/types'
import { calcDiscount, generateSlug } from '@/lib/utils'

interface ProductFormProps {
  onSuccess: () => void
  editProduct?: Product | null
  onCancelEdit?: () => void
}

export default function ProductForm({ onSuccess, editProduct, onCancelEdit }: ProductFormProps) {
  const isEdit = !!editProduct

  const [type, setType] = useState<ProductType>('influencer_available')
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [summary, setSummary] = useState('')
  const [category, setCategory] = useState('')
  const [keyBenefit, setKeyBenefit] = useState('')
  const [status, setStatus] = useState<ProductStatus>('live')
  const [sortOrder, setSortOrder] = useState(99)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  // 가격 (active_groupbuy)
  const [storePrice, setStorePrice] = useState('')
  const [groupPrice, setGroupPrice] = useState('')
  const [paymentUrl, setPaymentUrl] = useState('')
  const [reelsUrl, setReelsUrl] = useState('')
  const [saleUrl, setSaleUrl] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  // 상세 (active_groupbuy 상세 페이지)
  const [promoText, setPromoText] = useState('')
  const [promoImages, setPromoImages] = useState('')
  const [benefits, setBenefits] = useState('')
  const [shippingFee, setShippingFee] = useState('')
  const [shippingSchedule, setShippingSchedule] = useState('')
  const [exchangePolicy, setExchangePolicy] = useState('')
  const [csContact, setCsContact] = useState('')
  const [productInfo, setProductInfo] = useState('')
  const [sellerInfo, setSellerInfo] = useState('')
  const [options, setOptions] = useState<{ name: string; store_price: string; price: string }[]>([])
  const [salesRecord, setSalesRecord] = useState('')
  const [sampleSupport, setSampleSupport] = useState<SampleSupport | ''>('')
  const [brandHandlesShipping, setBrandHandlesShipping] = useState<BrandShipping | ''>('')
  const [brandHandlesCs, setBrandHandlesCs] = useState(false)
  const [freeShippingThreshold, setFreeShippingThreshold] = useState('')
  const [brand, setBrand] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const discount = calcDiscount(Number(storePrice) || null, Number(groupPrice) || null)

  useEffect(() => {
    if (editProduct) {
      setType(editProduct.type || 'influencer_available')
      setName(editProduct.name)
      setSlug(editProduct.slug || '')
      setSummary(editProduct.summary || '')
      setCategory(editProduct.category || '')
      setKeyBenefit(editProduct.key_benefit || '')
      setStatus(editProduct.status)
      setSortOrder(editProduct.sort_order ?? 0)
      setImagePreview(editProduct.image_url || null)
      setImageFile(null)
      setOptions(editProduct.options ? editProduct.options.map(o => ({ name: o.name, store_price: o.store_price?.toString() ?? '', price: o.price.toString() })) : [])
      setStorePrice(editProduct.store_price?.toString() || '')
      setGroupPrice(editProduct.group_price?.toString() || '')
      setPaymentUrl(editProduct.payment_url || '')
      setReelsUrl(editProduct.reels_url || '')
      setSaleUrl(editProduct.sale_url || '')
      setStartDate(editProduct.start_date ? editProduct.start_date.slice(0, 10) : '')
      setEndDate(editProduct.end_date ? editProduct.end_date.slice(0, 10) : '')
      setPromoText(editProduct.promo_text || '')
      setPromoImages((editProduct.promo_images || []).join('\n'))
      setBenefits((editProduct.benefits || []).join('\n'))
      setShippingFee(editProduct.shipping_fee || '')
      setShippingSchedule(editProduct.shipping_schedule || '')
      setExchangePolicy(editProduct.exchange_policy || '')
      setCsContact(editProduct.cs_contact || '')
      setProductInfo(editProduct.product_info || '')
      setSellerInfo(editProduct.seller_info || '')
      setSalesRecord(editProduct.sales_record || '')
      setSampleSupport(editProduct.sample_support || '')
      setBrandHandlesShipping(editProduct.brand_handles_shipping || '')
      setBrandHandlesCs(editProduct.brand_handles_cs || false)
      setFreeShippingThreshold(editProduct.free_shipping_threshold?.toString() || '')
      setBrand(editProduct.brand || '')
    } else {
      setType('influencer_available')
      setName(''); setSlug(''); setSummary(''); setCategory(''); setKeyBenefit('')
      setStatus('live'); setSortOrder(0); setImagePreview(null); setImageFile(null)
      setOptions([])
      setStorePrice(''); setGroupPrice(''); setPaymentUrl(''); setReelsUrl(''); setSaleUrl(''); setStartDate(''); setEndDate('')
      setPromoText(''); setPromoImages(''); setBenefits('')
      setShippingFee(''); setShippingSchedule(''); setExchangePolicy('')
      setCsContact(''); setProductInfo(''); setSellerInfo(''); setSalesRecord('')
      setSampleSupport(''); setBrandHandlesShipping(''); setBrandHandlesCs(false)
      setFreeShippingThreshold(''); setBrand('')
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
        const uploadForm = new FormData()
        uploadForm.append('file', imageFile)
        const uploadRes = await fetch('/api/admin/upload', { method: 'POST', body: uploadForm })
        if (!uploadRes.ok) {
          const d = await uploadRes.json()
          throw new Error('이미지 업로드 실패: ' + (d.error || '알 수 없는 오류'))
        }
        const { url } = await uploadRes.json()
        image_url = url
      }

      // URL 전체가 입력된 경우 마지막 경로만 추출
      const cleanSlug = (s: string) => {
        let v = s.trim()
        try { v = new URL(v.startsWith('http') ? v : 'https://' + v).pathname.split('/').filter(Boolean).pop() || v } catch { /* not a URL */ }
        return v.toLowerCase().replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-|-$/g, '')
      }
      const rawSlug = slug.trim() || (!isEdit ? generateSlug(name) : editProduct?.slug || generateSlug(name))
      const finalSlug = cleanSlug(rawSlug)

      const validOptions: ProductOption[] = options
        .filter(o => o.price)
        .map(o => ({ name: o.name, store_price: o.store_price ? Number(o.store_price) : undefined, price: Number(o.price) }))
      const hasOptions = validOptions.length > 0

      const payload = {
        type,
        name,
        slug: finalSlug,
        summary: summary || null,
        category: category || null,
        key_benefit: keyBenefit || null,
        image_url,
        status,
        sort_order: sortOrder,
        store_price: storePrice ? Number(storePrice) : null,
        group_price: hasOptions ? validOptions[0].price : (groupPrice ? Number(groupPrice) : null),
        options: hasOptions ? validOptions : null,
        sales_record: salesRecord || null,
        sample_support: sampleSupport || null,
        brand_handles_shipping: brandHandlesShipping || null,
        brand_handles_cs: brandHandlesCs,
        free_shipping_threshold: freeShippingThreshold ? Number(freeShippingThreshold) : null,
        brand: brand || null,
        payment_url: paymentUrl || null,
        reels_url: reelsUrl || null,
        sale_url: saleUrl || null,
        start_date: startDate ? `${startDate}T00:00:00+09:00` : null,
        end_date: endDate ? `${endDate}T23:59:59+09:00` : null,
        promo_text: promoText || null,
        promo_images: promoImages ? promoImages.split('\n').filter(Boolean) : null,
        benefits: benefits ? benefits.split('\n').filter(Boolean) : null,
        shipping_fee: shippingFee || null,
        shipping_schedule: shippingSchedule || null,
        exchange_policy: exchangePolicy || null,
        cs_contact: csContact || null,
        product_info: productInfo || null,
        seller_info: sellerInfo || null,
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
      }
      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const cls = "w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
  const st = {borderColor:'#eadcc2'}
  const isActive = type === 'active_groupbuy' || type === 'both'

  return (
    <form onSubmit={handleSubmit} className="bg-white border rounded-2xl p-6" style={st}>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold" style={{color:'#183328'}}>{isEdit ? '상품 수정' : '상품 추가'}</h2>
        {isEdit && <button type="button" onClick={onCancelEdit} className="text-sm" style={{color:'#8a9e96'}}>취소</button>}
      </div>

      {/* 상품 구분 */}
      <div className="mb-5 p-4 rounded-xl" style={{background:'#f9f7f0'}}>
        <label className="block text-sm font-bold mb-3" style={{color:'#183328'}}>상품 구분 *</label>
        <div className="flex gap-3 flex-wrap">
          <label className="flex-1 min-w-[140px] flex items-center gap-2 p-3 rounded-xl cursor-pointer transition-colors"
            style={{border: type === 'influencer_available' ? '2px solid #183328' : '2px solid #eadcc2', background: type === 'influencer_available' ? 'white' : 'transparent'}}>
            <input type="radio" name="type" value="influencer_available" checked={type === 'influencer_available'} onChange={() => setType('influencer_available')} className="sr-only" />
            <div>
              <p className="text-sm font-bold" style={{color:'#183328'}}>공구 파트너 모집</p>
              <p className="text-xs" style={{color:'#8a9e96'}}>인플루언서용 — DM 문의 유도</p>
            </div>
          </label>
          <label className="flex-1 min-w-[140px] flex items-center gap-2 p-3 rounded-xl cursor-pointer transition-colors"
            style={{border: type === 'active_groupbuy' ? '2px solid #183328' : '2px solid #eadcc2', background: type === 'active_groupbuy' ? 'white' : 'transparent'}}>
            <input type="radio" name="type" value="active_groupbuy" checked={type === 'active_groupbuy'} onChange={() => setType('active_groupbuy')} className="sr-only" />
            <div>
              <p className="text-sm font-bold" style={{color:'#183328'}}>공구중인 상품</p>
              <p className="text-xs" style={{color:'#8a9e96'}}>마실곰 직접 운영 — 결제 링크 연결</p>
            </div>
          </label>
          <label className="flex-1 min-w-[140px] flex items-center gap-2 p-3 rounded-xl cursor-pointer transition-colors"
            style={{border: type === 'both' ? '2px solid #0369a1' : '2px solid #eadcc2', background: type === 'both' ? '#f0f9ff' : 'transparent'}}>
            <input type="radio" name="type" value="both" checked={type === 'both'} onChange={() => setType('both')} className="sr-only" />
            <div>
              <p className="text-sm font-bold" style={{color:'#183328'}}>양쪽 모두 게시 ✦</p>
              <p className="text-xs" style={{color:'#8a9e96'}}>파트너 모집 + 공구중인 상품 동시 표시</p>
            </div>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 기본 정보 */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>상품명 *</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="상품명" className={cls} style={st} required />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
            URL 슬러그
            <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>공백 → 자동 생성 (/products/[슬러그])</span>
          </label>
          <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="비우면 자동 생성" className={cls} style={st} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>핵심 이점 한 줄 (카드에 표시)</label>
          <input type="text" value={keyBenefit} onChange={(e) => setKeyBenefit(e.target.value)} placeholder="예: 국내산 100% 압착 참기름, 500ml" className={cls} style={st} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>카테고리</label>
          <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="예: 오일, 김, 참깨" className={cls} style={st} maxLength={6} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
            브랜드명
            <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>같은 브랜드 2개↑ → 라인업으로 묶음 표시</span>
          </label>
          <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="예: 클렌하임" className={cls} style={st} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
            노출 순서
            <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>1 = 가장 왼쪽</span>
          </label>
          <input type="number" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} className={cls} style={st} min={1} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
            판매 이력 뱃지
            <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>카드에 뱃지로 표시 (예: 500대 이상)</span>
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold" style={{color:'#8a9e96'}}>#</span>
            <input type="text" value={salesRecord} onChange={(e) => setSalesRecord(e.target.value)}
              placeholder="500대 이상 판매이력" className={`flex-1 border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-600`} style={st} />
          </div>
          {salesRecord && (
            <div className="mt-1.5">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#fff8ec', color:'#183328', border:'1px solid #eadcc2'}}>
                #{salesRecord}
              </span>
            </div>
          )}
        </div>
        {/* 서비스 지원 태그 */}
        <div className="md:col-span-2">
          <div className="border rounded-xl p-4" style={{borderColor:'#eadcc2', background:'#fafaf8'}}>
            <p className="text-sm font-bold mb-3" style={{color:'#183328'}}>서비스 지원 태그 <span className="text-xs font-normal" style={{color:'#8a9e96'}}>(카드에 뱃지로 표시)</span></p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* 샘플 지원 */}
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{color:'#4d5f55'}}>🎁 샘플 지원</label>
                <select
                  value={sampleSupport}
                  onChange={(e) => setSampleSupport(e.target.value as SampleSupport | '')}
                  className={cls} style={st}
                >
                  <option value="">없음</option>
                  <option value="free">무상 샘플</option>
                  <option value="paid">유상 샘플</option>
                  <option value="rental">샘플 대여</option>
                </select>
              </div>
              {/* 배송 */}
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{color:'#4d5f55'}}>🚚 배송</label>
                <select
                  value={brandHandlesShipping}
                  onChange={(e) => setBrandHandlesShipping(e.target.value as BrandShipping | '')}
                  className={cls} style={st}
                >
                  <option value="">없음</option>
                  <option value="free">무료 배송</option>
                  <option value="paid">유료 배송</option>
                </select>
              </div>
              {/* 조건 무료배송 */}
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{color:'#4d5f55'}}>🚚 조건 무료배송 기준금액</label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    value={freeShippingThreshold}
                    onChange={(e) => setFreeShippingThreshold(e.target.value)}
                    placeholder="예: 30000"
                    className={cls} style={{...st, flex:1}}
                    min={0}
                  />
                  <span className="text-xs whitespace-nowrap" style={{color:'#8a9e96'}}>원 이상</span>
                </div>
                {freeShippingThreshold && (
                  <span className="inline-block mt-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{background:'#e0f7fa', color:'#006064', border:'1px solid #80deea'}}>
                    🚚 {Number(freeShippingThreshold).toLocaleString('ko-KR')}원 이상 무료배송
                  </span>
                )}
              </div>
              {/* CS 본사 전담 */}
              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2.5 cursor-pointer p-3 rounded-xl transition-colors"
                  style={{border:`2px solid ${brandHandlesCs ? '#183328' : '#eadcc2'}`, background: brandHandlesCs ? '#f0faf4' : 'white'}}>
                  <input
                    type="checkbox"
                    checked={brandHandlesCs}
                    onChange={(e) => setBrandHandlesCs(e.target.checked)}
                    className="w-4 h-4 accent-green-800"
                  />
                  <div>
                    <p className="text-sm font-bold" style={{color:'#183328'}}>💬 CS 본사 전담</p>
                    <p className="text-xs" style={{color:'#8a9e96'}}>공급사가 CS 처리</p>
                  </div>
                </label>
              </div>
            </div>
            {/* 미리보기 */}
            {(sampleSupport || !!brandHandlesShipping || brandHandlesCs || freeShippingThreshold) && (
              <div className="mt-3 pt-3 flex flex-wrap gap-1.5" style={{borderTop:'1px solid #eadcc2'}}>
                <p className="w-full text-xs mb-1" style={{color:'#8a9e96'}}>카드 미리보기:</p>
                {sampleSupport === 'free' && <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#e8f5e9', color:'#1b5e20', border:'1px solid #a5d6a7'}}>🎁 샘플 무상</span>}
                {sampleSupport === 'paid' && <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#fff8ec', color:'#7c4a00', border:'1px solid #f2b866'}}>🎁 샘플 유상</span>}
                {sampleSupport === 'rental' && <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#e8f0ff', color:'#1a237e', border:'1px solid #90caf9'}}>🎁 샘플 대여</span>}
                {brandHandlesShipping === 'free' && <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#e0f2f1', color:'#004d40', border:'1px solid #80cbc4'}}>🚚 배송 무료</span>}
                {brandHandlesShipping === 'paid' && <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#fff3e0', color:'#7c4a00', border:'1px solid #ffcc80'}}>🚚 배송 유료</span>}
                {brandHandlesCs && <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#f3e5f5', color:'#4a148c', border:'1px solid #ce93d8'}}>💬 CS 본사 전담</span>}
                {freeShippingThreshold && <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{background:'#e0f7fa', color:'#006064', border:'1px solid #80deea'}}>🚚 {Number(freeShippingThreshold).toLocaleString('ko-KR')}원 이상 무료배송</span>}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>상태</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as ProductStatus)} className={cls} style={st}>
            {ALL_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
          </select>
        </div>

        {/* 가격 (두 타입 공통) */}
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
            스토어가 (원)
            {discount !== null && (
              <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full" style={{background:'#f2b866', color:'#183328'}}>{discount}% 할인</span>
            )}
          </label>
          <input type="number" value={storePrice} onChange={(e) => setStorePrice(e.target.value)} placeholder="예: 25000" className={cls} style={st} min={0} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
            공구가 (원)
            <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>단일가 — 옵션이 없을 때 사용</span>
          </label>
          <input type="number" value={options.length > 0 ? '' : groupPrice}
            onChange={(e) => setGroupPrice(e.target.value)}
            placeholder={options.length > 0 ? '옵션 가격 사용 중' : '예: 18000'}
            disabled={options.length > 0}
            className={cls} style={{...st, opacity: options.length > 0 ? 0.4 : 1}} min={0} />
        </div>

        {/* 옵션 섹션 */}
        <div className="md:col-span-2">
          <div className="border rounded-xl p-4" style={{borderColor:'#eadcc2', background:'#fafaf8'}}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-bold" style={{color:'#183328'}}>가격 옵션</p>
                <p className="text-xs" style={{color:'#8a9e96'}}>단량·구성이 다른 경우 옵션별 공구가를 추가하세요 (예: 싱글/더블, 300ml/500ml)</p>
              </div>
              <button type="button"
                onClick={() => setOptions(prev => [...prev, { name: '', store_price: '', price: '' }])}
                className="text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                style={{background:'#183328', color:'white'}}>
                + 옵션 추가
              </button>
            </div>
            {options.length === 0 ? (
              <p className="text-xs text-center py-3" style={{color:'#b0b8b4'}}>옵션 없음 — 위 단일가 사용</p>
            ) : (
              <div className="flex flex-col gap-2">
                <div className="grid text-xs font-medium px-1" style={{gridTemplateColumns:'1fr 100px 100px 24px', gap:'8px', color:'#8a9e96'}}>
                  <span>옵션명</span><span>정상가</span><span>공구가</span><span/>
                </div>
                {options.map((opt, i) => {
                  const optDiscount = opt.store_price && opt.price
                    ? Math.round((1 - Number(opt.price) / Number(opt.store_price)) * 100)
                    : null
                  return (
                    <div key={i} className="flex flex-col gap-1">
                      <div className="grid items-center" style={{gridTemplateColumns:'1fr 100px 100px 24px', gap:'8px'}}>
                        <input
                          type="text"
                          value={opt.name}
                          onChange={(e) => setOptions(prev => prev.map((o, idx) => idx === i ? {...o, name: e.target.value} : o))}
                          placeholder="예: 싱글, 300ml"
                          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                          style={st}
                        />
                        <input
                          type="number"
                          value={opt.store_price}
                          onChange={(e) => setOptions(prev => prev.map((o, idx) => idx === i ? {...o, store_price: e.target.value} : o))}
                          placeholder="정상가"
                          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                          style={st}
                          min={0}
                        />
                        <input
                          type="number"
                          value={opt.price}
                          onChange={(e) => setOptions(prev => prev.map((o, idx) => idx === i ? {...o, price: e.target.value} : o))}
                          placeholder="공구가"
                          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                          style={st}
                          min={0}
                        />
                        <button type="button"
                          onClick={() => setOptions(prev => prev.filter((_, idx) => idx !== i))}
                          className="text-xs flex items-center justify-center hover:opacity-70"
                          style={{color:'#ef4444'}}>
                          ✕
                        </button>
                      </div>
                      {optDiscount !== null && optDiscount > 0 && (
                        <span className="self-start text-xs font-bold px-2 py-0.5 rounded-full ml-1" style={{background:'#fee3e3', color:'#c0392b'}}>
                          {opt.name || `옵션${i+1}`} {optDiscount}% 할인
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
        {!isActive && (
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>네이버 스토어 URL</label>
            <input type="url" value={saleUrl} onChange={(e) => setSaleUrl(e.target.value)} placeholder="https://smartstore.naver.com/..." className={cls} style={st} />
          </div>
        )}
        {isActive && (
          <>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
                공구 릴스 링크
                <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>결제 버튼 위에 표시 (인스타그램 릴스 등)</span>
              </label>
              <input type="url" value={reelsUrl} onChange={(e) => setReelsUrl(e.target.value)} placeholder="https://www.instagram.com/reel/..." className={cls} style={st} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>결제 링크</label>
              <input type="url" value={paymentUrl} onChange={(e) => setPaymentUrl(e.target.value)} placeholder="https://smartstore.naver.com/..." className={cls} style={st} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>네이버 스토어 URL <span className="text-xs font-normal" style={{color:'#8a9e96'}}>(상세내역 보기 버튼)</span></label>
              <input type="url" value={saleUrl} onChange={(e) => setSaleUrl(e.target.value)} placeholder="https://smartstore.naver.com/..." className={cls} style={st} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>공구 시작일
                <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>도달 시 자동으로 &quot;진행중&quot;으로 전환</span>
              </label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={cls} style={st} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>공구 마감일</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={cls} style={st} />
            </div>
          </>
        )}

        {/* 이미지 */}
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

        {/* 상세 페이지 필드 (active_groupbuy 또는 선택 입력) */}
        {isActive && (
          <>
            <div className="md:col-span-2 mt-2">
              <div className="border-t pt-4" style={{borderColor:'#f0ebe0'}}>
                <p className="text-xs font-bold tracking-wide uppercase mb-4" style={{color:'#8a9e96'}}>상세 페이지 내용</p>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>추천 이유 / 홍보 내용</label>
              <textarea value={promoText} onChange={(e) => setPromoText(e.target.value)} rows={4} className={`${cls} resize-none`} style={st} placeholder="상품의 특징, 사용 장면, 추천 이유 등" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
                공구 혜택
                <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>한 줄에 하나씩 입력</span>
              </label>
              <textarea value={benefits} onChange={(e) => setBenefits(e.target.value)} rows={3} className={`${cls} resize-none`} style={st} placeholder={"가격 할인 20%\n사은품: 미니 샘플 증정\n무료배송"} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>
                상세 사진 URL
                <span className="ml-2 text-xs font-normal" style={{color:'#8a9e96'}}>한 줄에 하나씩</span>
              </label>
              <textarea value={promoImages} onChange={(e) => setPromoImages(e.target.value)} rows={2} className={`${cls} resize-none`} style={st} placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>배송비</label>
              <input type="text" value={shippingFee} onChange={(e) => setShippingFee(e.target.value)} placeholder="예: 무료배송 / 3,000원" className={cls} style={st} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>발송 일정</label>
              <input type="text" value={shippingSchedule} onChange={(e) => setShippingSchedule(e.target.value)} placeholder="예: 마감 후 3~5일 이내 발송" className={cls} style={st} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>교환·환불 정책</label>
              <input type="text" value={exchangePolicy} onChange={(e) => setExchangePolicy(e.target.value)} placeholder="예: 수령 후 7일 이내 가능" className={cls} style={st} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>CS 연락처</label>
              <input type="text" value={csContact} onChange={(e) => setCsContact(e.target.value)} placeholder="예: 카카오톡 채널 / 이메일" className={cls} style={st} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>상품정보고시</label>
              <textarea value={productInfo} onChange={(e) => setProductInfo(e.target.value)} rows={3} className={`${cls} resize-none`} style={st} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{color:'#183328'}}>네이버스토어 판매자 정보</label>
              <textarea value={sellerInfo} onChange={(e) => setSellerInfo(e.target.value)} rows={2} className={`${cls} resize-none`} style={st} />
            </div>
          </>
        )}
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
