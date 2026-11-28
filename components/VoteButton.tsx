'use client'

import { useEffect, useState } from 'react'
import { ProductStatus } from '@/lib/types'
import VoteCompleteModal from './VoteCompleteModal'

interface VoteButtonProps {
  productId: string
  productName: string
  status: ProductStatus
  initialVoteCount: number
  goalVotes: number
  kakaoUrl: string
}

export default function VoteButton({
  productId, productName, status, initialVoteCount, goalVotes, kakaoUrl,
}: VoteButtonProps) {
  const [voteCount, setVoteCount] = useState(initialVoteCount)
  const [hasVoted, setHasVoted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const isEnded = status === 'closed' || status === 'dropped'
  const isUpcoming = status === 'upcoming'
  const pct = Math.min(Math.round((voteCount / Math.max(goalVotes, 1)) * 100), 100)
  const isGoalReached = voteCount >= goalVotes

  useEffect(() => {
    try {
      if (localStorage.getItem(`voted_${productId}`) === 'true') setHasVoted(true)
    } catch {}
  }, [productId])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleVote = async () => {
    if (isEnded || isUpcoming || hasVoted || isLoading) return
    setIsLoading(true)
    setVoteCount((c) => c + 1) // optimistic
    try {
      const res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      })
      if (res.status === 201) {
        setHasVoted(true)
        try { localStorage.setItem(`voted_${productId}`, 'true') } catch {}
        try {
          if (!localStorage.getItem(`vote_modal_${productId}`)) {
            localStorage.setItem(`vote_modal_${productId}`, 'shown')
            setShowModal(true)
          }
        } catch {}
      } else if (res.status === 409) {
        setVoteCount((c) => c - 1)
        setHasVoted(true)
        try { localStorage.setItem(`voted_${productId}`, 'true') } catch {}
        showToast('이미 투표하셨습니다.')
      } else {
        setVoteCount((c) => c - 1) // rollback
        showToast('잠시 후 다시 시도해 주세요.')
      }
    } catch {
      setVoteCount((c) => c - 1)
      showToast('네트워크 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = async () => {
    if (!hasVoted || isLoading) return
    setIsLoading(true)
    setVoteCount((c) => c - 1)
    try {
      const res = await fetch('/api/vote', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      })
      if (res.ok) {
        setHasVoted(false)
        try { localStorage.removeItem(`voted_${productId}`) } catch {}
      } else {
        setVoteCount((c) => c + 1) // rollback
        showToast('취소 처리 중 오류가 발생했습니다.')
      }
    } catch {
      setVoteCount((c) => c + 1)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {/* 333표 달성 배너 */}
      {isGoalReached && (
        <div className="rounded-xl px-3 py-2.5 text-center" style={{background:'#183328'}}>
          <p className="text-xs font-bold" style={{color:'#f2b866'}}>🎉 목표 달성! 공구 추진 예정</p>
          <p className="text-xs mt-0.5" style={{color:'#8aad9d'}}>곧 공구 일정을 안내드릴게요.</p>
        </div>
      )}

      {/* 진행률 바 */}
      <div>
        <div className="w-full h-1.5 rounded-full overflow-hidden" style={{background:'#eadcc2'}}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: isGoalReached ? '#24493a' : '#e8a33d',
            }}
          />
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-xs font-medium" style={{color:'#183328'}}>
            <strong>{voteCount.toLocaleString()}명</strong>이 소싱을 희망해요
          </span>
          <span className="text-xs" style={{color:'#8a9e96'}}>목표 {goalVotes.toLocaleString()}명</span>
        </div>
      </div>

      {/* 버튼 */}
      <div className="relative">
        {isEnded ? (
          <button disabled className="w-full h-11 rounded-btn text-sm font-medium" style={{background:'#f3f4f6', color:'#9ca3af'}}>
            {status === 'dropped' ? '소싱 어려움' : '종료'}
          </button>
        ) : isUpcoming ? (
          <a
            href={kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 w-full h-11 rounded-btn text-sm font-bold transition-opacity hover:opacity-90"
            style={{background:'#fee500', color:'#191600'}}
          >
            오픈 알림 받기
          </a>
        ) : hasVoted ? (
          <button
            onClick={handleCancel}
            disabled={isLoading}
            className="w-full h-11 rounded-btn text-sm font-medium border transition-colors hover:bg-cream disabled:opacity-50"
            style={{border:'1.5px solid #24493a', color:'#24493a', background:'white'}}
          >
            {isLoading ? '처리 중...' : '소싱 희망 완료 · 취소하기'}
          </button>
        ) : (
          <button
            onClick={handleVote}
            disabled={isLoading}
            className="w-full h-11 rounded-btn text-sm font-bold text-white transition-colors hover:opacity-90 disabled:opacity-50 active:scale-95"
            style={{background:'#24493a'}}
          >
            {isLoading ? '처리 중...' : '저도 소싱을 희망해요!'}
          </button>
        )}

        {toast && (
          <div className="absolute bottom-full left-0 right-0 mb-2 text-white text-xs px-3 py-2 rounded-xl shadow-lg text-center z-10"
            style={{background:'#183328'}}>
            {toast}
          </div>
        )}
      </div>

      {showModal && (
        <VoteCompleteModal
          productName={productName}
          kakaoUrl={kakaoUrl}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
