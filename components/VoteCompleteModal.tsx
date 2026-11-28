'use client'

interface VoteCompleteModalProps {
  productName: string
  kakaoUrl: string
  onClose: () => void
}

export default function VoteCompleteModal({ productName, kakaoUrl, onClose }: VoteCompleteModalProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50"
        onClick={onClose}
      />

      {/* Modal (bottom sheet on mobile, centered on desktop) */}
      <div className="fixed z-50 bottom-0 left-0 right-0 md:bottom-auto md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 md:w-full md:max-w-[400px]">
        <div className="bg-white rounded-t-[28px] md:rounded-[28px] px-6 py-8 shadow-2xl">
          {/* 체크 아이콘 */}
          <div className="flex justify-center mb-5">
            <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{background:'#24493a'}}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
          </div>

          <h3 className="font-serif text-xl text-center mb-2" style={{color:'#183328'}}>소싱 희망 투표 완료!</h3>
          <p className="text-sm text-center mb-5" style={{color:'#4d5f55'}}>
            <strong style={{color:'#183328'}}>{productName}</strong>에 한 표를 보태셨어요.<br />
            목표 인원이 모이면 제조사 협의를 시작합니다.
          </p>

          {/* 카카오 유도 박스 */}
          <div className="rounded-[16px] p-4 mb-5" style={{background:'#fee9a8'}}>
            <p className="font-bold text-sm mb-1" style={{color:'#5a3500'}}>공구가 열리면 카톡으로 알려드릴까요?</p>
            <p className="text-xs" style={{color:'#7a5c00'}}>채널을 추가하면 오픈 일정 · 공구가 · 마감 임박 소식을 가장 먼저 알려드려요.</p>
          </div>

          {/* 주 버튼 */}
          <a
            href={kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full h-[52px] rounded-btn font-bold text-sm mb-3 transition-opacity hover:opacity-90"
            style={{background:'#fee500', color:'#191600'}}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#191600">
              <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
            </svg>
            카카오톡으로 오픈 알림 받기
          </a>

          {/* 보조 링크 */}
          <button
            onClick={onClose}
            className="w-full text-center text-sm font-medium transition-colors hover:opacity-70"
            style={{color:'#4d5f55'}}
          >
            다른 상품도 둘러보기
          </button>
        </div>
      </div>
    </>
  )
}
