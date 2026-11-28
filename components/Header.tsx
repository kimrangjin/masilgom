import Link from 'next/link'

export default function Header() {
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || '#'

  return (
    <header className="bg-card border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-green">마실곰</span>
          <span className="text-sm text-gray-500 hidden sm:block">공동구매 에이전트</span>
        </Link>

        <a
          href={kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-orange hover:bg-orange-dark text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
        >
          카카오톡 채널 추가
        </a>
      </div>
    </header>
  )
}
