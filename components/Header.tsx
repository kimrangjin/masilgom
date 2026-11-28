import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || '#'

  return (
    <header className="bg-white border-b border-secondary sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden">
            <Image src="/masilgom-logo.jpg" alt="마실곰" fill className="object-cover" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold text-green tracking-tight" style={{fontFamily:'Gowun Batang, serif'}}>마실곰</span>
            <span className="text-[10px] text-gray-400 hidden sm:block tracking-widest uppercase">Group Buying</span>
          </div>
        </Link>

        <a
          href={kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green hover:bg-green-dark text-white text-sm font-medium px-5 py-2 rounded-full transition-all"
        >
          마실곰과 협업제안하기
        </a>
      </div>
    </header>
  )
}
