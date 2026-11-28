'use client'

import { useEffect, useState } from 'react'
import { SourceStatus } from '@/lib/types'

interface VoteButtonProps {
  productId: string
  status: SourceStatus
  initialVoteCount: number
}

export default function VoteButton({ productId, status, initialVoteCount }: VoteButtonProps) {
  const [voteCount, setVoteCount] = useState(initialVoteCount)
  const [hasVoted, setHasVoted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const isEnded = status === '종료'

  useEffect(() => {
    try {
      const voted = localStorage.getItem(`voted_${productId}`)
      if (voted === 'true') setHasVoted(true)
    } catch {}
  }, [productId])

  const showToast = (message: string) => {
    setToast(message)
    setTimeout(() => setToast(null), 3000)
  }

  const handleVote = async () => {
    if (isEnded || hasVoted || isLoading) return

    setIsLoading(true)
    try {
      let voterId: string
      try {
        voterId = localStorage.getItem('masilgom_voter_id') || ''
        if (!voterId) {
          voterId = crypto.randomUUID()
          localStorage.setItem('masilgom_voter_id', voterId)
        }
      } catch {
        voterId = Math.random().toString(36).slice(2)
      }

      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: productId, voter_id: voterId }),
      })

      if (res.status === 201) {
        setVoteCount((c) => c + 1)
        setHasVoted(true)
        try { localStorage.setItem(`voted_${productId}`, 'true') } catch {}
        showToast('소중한 의견 감사합니다!\n마실곰이 제조사와 소싱을 검토하겠습니다.')
      } else if (res.status === 409) {
        setHasVoted(true)
        showToast('이미 투표하셨습니다.')
      } else {
        showToast('잠시 후 다시 시도해 주세요.')
      }
    } catch {
      showToast('네트워크 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">
          <span className="font-semibold text-text-main">{voteCount.toLocaleString()}</span>명이 소싱을 희망해요
        </span>

        <button
          onClick={handleVote}
          disabled={isEnded || hasVoted || isLoading}
          className={`text-sm font-medium px-4 py-2 rounded-full transition-all ${
            isEnded
              ? 'bg-secondary text-gray-400 cursor-not-allowed'
              : hasVoted
              ? 'bg-secondary text-green cursor-default'
              : 'bg-green hover:bg-green-dark text-white active:scale-95'
          }`}
        >
          {isLoading
            ? '처리 중...'
            : isEnded
            ? '소싱 종료'
            : hasVoted
            ? '✓ 투표 완료'
            : '저도 소싱을 희망해요!'}
        </button>
      </div>

      {toast && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-text-main text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-pre-line text-center z-10">
          {toast}
        </div>
      )}
    </div>
  )
}
