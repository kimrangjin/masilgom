'use client'

import { useState } from 'react'

export default function RequestForm() {
  const [name, setName] = useState('')
  const [link, setLink] = useState('')
  const [reason, setReason] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null)

  const showToast = (msg: string, ok: boolean) => {
    setToast({ msg, ok })
    setTimeout(() => setToast(null), 4000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setIsLoading(true)
    try {
      const res = await fetch('/api/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, link, reason }),
      })
      if (res.ok) {
        setName('')
        setLink('')
        setReason('')
        showToast('요청이 접수됐어요. 목록에 올라오면 카톡으로 알려드릴게요.', true)
      } else if (res.status === 429) {
        showToast('하루 요청 한도(5건)에 도달했습니다. 내일 다시 시도해 주세요.', false)
      } else {
        showToast('요청 처리 중 오류가 발생했습니다.', false)
      }
    } catch {
      showToast('네트워크 오류가 발생했습니다.', false)
    } finally {
      setIsLoading(false)
    }
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.1)',
    border: '1.5px solid rgba(255,255,255,0.2)',
    color: 'white',
    borderRadius: '12px',
    padding: '12px 14px',
    fontSize: '14px',
    width: '100%',
    outline: 'none',
  } as React.CSSProperties

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div>
        <label className="block text-xs font-medium mb-1.5" style={{color:'#8aad9d'}}>
          상품명 또는 브랜드 <span style={{color:'#f2b866'}}>*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="예: 초음파식 가습기 2L"
          style={inputStyle}
          required
        />
      </div>
      <div>
        <label className="block text-xs font-medium mb-1.5" style={{color:'#8aad9d'}}>현재 최저가 사이트 링크 <span style={{color:'#f2b866'}}>*</span></label>
        <input
          type="url"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="https://"
          style={inputStyle}
          required
        />
      </div>
      <div>
        <label className="block text-xs font-medium mb-1.5" style={{color:'#8aad9d'}}>이 상품이 필요한 이유 (선택)</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="자주 쓰는데 가격이 부담돼요"
          rows={3}
          style={{...inputStyle, resize:'none'}}
        />
      </div>

      {toast && (
        <div
          className="text-sm px-4 py-3 rounded-xl"
          style={toast.ok
            ? {background:'rgba(242,184,102,0.2)', color:'#f2b866'}
            : {background:'rgba(255,100,100,0.2)', color:'#ff8080'}
          }
        >
          {toast.msg}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading || !name.trim()}
        className="h-12 rounded-btn font-bold text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
        style={{background:'#f2b866', color:'#183328'}}
      >
        {isLoading ? '접수 중...' : '상품 요청 보내기'}
      </button>
    </form>
  )
}
