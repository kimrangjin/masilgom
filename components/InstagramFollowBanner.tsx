'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function InstagramFollowBanner({ instaUrl }: { instaUrl: string }) {
  const [handle, setHandle] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const cleaned = handle.replace(/^@/, '').trim()
    if (!cleaned) return

    setStatus('loading')
    const supabase = createClient()
    const { error } = await supabase
      .from('instagram_follows')
      .insert({ instagram_handle: cleaned })

    setStatus(error ? 'error' : 'done')
  }

  return (
    <div className="mt-4 rounded-xl overflow-hidden self-start w-full max-w-sm" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
      {/* 인스타 팔로우 버튼 */}
      <a
        href={instaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 px-4 py-3 transition-opacity hover:opacity-90"
        style={{ background: 'linear-gradient(90deg,#f9ce34,#ee2a7b,#6228d7)' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
        <div>
          <p className="text-xs text-white/80">팔로우하고 공구 소식 받기</p>
          <p className="text-sm font-bold text-white">마실곰 인스타그램 팔로우 →</p>
        </div>
      </a>

      {/* 계정명 입력 */}
      <div className="px-4 py-3">
        {status === 'done' ? (
          <p className="text-sm font-bold" style={{ color: '#6ee7b7' }}>✓ 계정명이 등록됐어요! 감사합니다 🐻</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={handle}
              onChange={e => setHandle(e.target.value)}
              placeholder="인스타 계정명 (@제외)"
              className="flex-1 text-sm px-3 h-9 rounded-lg outline-none"
              style={{ background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
              disabled={status === 'loading'}
            />
            <button
              type="submit"
              disabled={status === 'loading' || !handle.trim()}
              className="text-sm font-bold px-4 h-9 rounded-lg transition-opacity hover:opacity-90 disabled:opacity-40"
              style={{ background: '#f2b866', color: '#183328' }}
            >
              {status === 'loading' ? '...' : '등록'}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="text-xs mt-1" style={{ color: '#fca5a5' }}>오류가 발생했어요. 다시 시도해주세요.</p>
        )}
      </div>
    </div>
  )
}
