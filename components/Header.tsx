import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { href: '#vote',         label: '소싱 투표' },
  { href: '#how-it-works', label: '이용 방법' },
  { href: '#request',      label: '상품 요청' },
  { href: '#faq',          label: '자주 묻는 질문' },
]

export default function Header() {
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || '#'
  const instaUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'

  return (
    <header className="bg-white border-b sticky top-0 z-50" style={{borderColor:'#eadcc2'}}>
      <div className="container-main flex items-center justify-between h-16">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden">
            <Image src="/masilgom-logo.jpg" alt="마실곰" fill className="object-cover" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[15px] font-black text-green-deep tracking-tight">마실곰</span>
            <span className="text-[9px] text-text-sub tracking-widest uppercase hidden sm:block">MASILGOM MARKET</span>
          </div>
        </Link>

        {/* 중앙 내비게이션 (데스크톱) */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-sub hover:text-green-deep transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* 우측 버튼 */}
        <div className="flex items-center gap-2">
          <a
            href={kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 border text-sm font-medium px-4 h-9 rounded-btn transition-colors hover:bg-cream"
            style={{borderColor:'#eadcc2', color:'#183328'}}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#183328">
              <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
            </svg>
            브랜드·제조사 제안
          </a>
          <a
            href={kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-bold px-4 h-9 rounded-btn transition-colors"
            style={{background:'#fee500', color:'#191600'}}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#191600">
              <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
            </svg>
            카톡 알림 받기
          </a>
        </div>
      </div>
    </header>
  )
}
