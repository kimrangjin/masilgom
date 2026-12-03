interface Props {
  kakaoUrl: string
  instaUrl: string
}

export default function NotificationSection({ kakaoUrl, instaUrl }: Props) {
  return (
    <section className="py-14" style={{background:'#f2b866'}}>
      <div className="container-main text-center">
        <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{color:'#9a6a00'}}>STAY UPDATED</p>
        <h2 className="text-2xl md:text-3xl mb-2" style={{color:'#183328'}}>새 공구 상품 소식을 받아보세요</h2>
        <p className="text-sm mb-7" style={{color:'#7a5200'}}>
          카카오 채널 또는 인스타그램을 팔로우하면 새 공구 오픈 소식을 가장 먼저 받아볼 수 있어요.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-bold text-sm px-6 h-12 rounded-btn transition-opacity hover:opacity-90"
            style={{background:'#fee500', color:'#191600'}}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#191600">
              <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
            </svg>
            카카오톡 채널 추가
          </a>
          <a
            href={instaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-bold text-sm px-6 h-12 rounded-btn transition-opacity hover:opacity-80"
            style={{background:'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color:'white'}}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1.2" fill="white" stroke="none"/>
            </svg>
            인스타그램 팔로우
          </a>
        </div>
      </div>
    </section>
  )
}
