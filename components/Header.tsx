'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/products', label: '공구 파트너 모집' },
  { href: '/?tab=groupbuy', label: '공구중인 상품' },
  { href: '/about',    label: '마실곰 소개' },
  { href: '/propose',  label: '브랜드·제조사 제안' },
]

export default function Header() {
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || 'https://pf.kakao.com/_MxixgPX'
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <header className="bg-white border-b sticky top-0 z-50" style={{borderColor:'#eadcc2'}}>
      <div className="container-main flex items-center justify-between h-20">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 py-3 pr-4" onClick={() => setMenuOpen(false)}>
          <div className="relative w-9 h-9 rounded-xl overflow-hidden">
            <Image src="/masilgom-logo.jpg" alt="마실곰" fill sizes="40px" className="object-cover" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[15px] font-black text-green-deep tracking-tight">마실곰</span>
            <span className="text-[9px] text-text-sub tracking-widest uppercase hidden sm:block">MASILGOM MARKET</span>
          </div>
        </Link>

        {/* 중앙 내비게이션 (데스크톱) */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors whitespace-nowrap"
              style={{color: isActive(link.href) ? '#183328' : '#4d5f55'}}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="block h-0.5 mt-0.5 rounded-full" style={{background:'#f2b866'}} />
              )}
            </Link>
          ))}
          <Link
            href="/event"
            className="text-sm font-bold whitespace-nowrap px-3 py-1 rounded-full transition-opacity hover:opacity-80"
            style={{background:'#fff0d6', color:'#c47f00'}}
          >
            공구 EVENT ❤️
          </Link>
        </nav>

        {/* 우측 */}
        <div className="flex items-center gap-2">
          <a
            href={kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-sm font-bold px-4 h-9 rounded-btn transition-colors"
            style={{background:'#fee500', color:'#191600'}}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#191600">
              <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
            </svg>
            공구 알람받기
          </a>

          {/* 햄버거 (모바일/태블릿) */}
          <button
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg transition-colors hover:bg-cream"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#183328" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#183328" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t" style={{borderColor:'#eadcc2'}}>
          <nav className="container-main flex flex-col py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium py-3 border-b transition-colors"
                style={{borderColor:'#f0ebe0', color: isActive(link.href) ? '#183328' : '#4d5f55'}}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/live"
              className="text-sm font-bold py-3 border-b"
              style={{borderColor:'#f0ebe0', color:'#0369a1'}}
              onClick={() => setMenuOpen(false)}
            >
              공구중인 상품
            </Link>
            <Link
              href="/event"
              className="text-sm font-bold py-3 border-b"
              style={{borderColor:'#f0ebe0', color:'#c47f00'}}
              onClick={() => setMenuOpen(false)}
            >
              공구 EVENT ❤️
            </Link>
            <a
              href={kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-1.5 text-sm font-bold h-11 rounded-btn"
              style={{background:'#fee500', color:'#191600'}}
              onClick={() => setMenuOpen(false)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#191600">
                <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z"/>
              </svg>
              공구 알람받기
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}