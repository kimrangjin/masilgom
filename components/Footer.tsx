'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Footer() {
  const pathname = usePathname()
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || 'https://pf.kakao.com/_MxixgPX'
  const instaUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/masilgom_market/'
  const bg = pathname === '/products' ? '#1F3C88' : '#183328'

  return (
    <footer style={{background: bg}} className="text-white">
      <div className="container-main py-10">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8">
          {/* 로고 + SNS 링크 */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden">
                <Image src="/masilgom-logo.jpg" alt="마실곰" fill sizes="40px" className="object-cover" />
              </div>
              <span className="font-serif font-black text-sm tracking-tight">마실곰</span>
            </div>
            <div className="flex items-center gap-5 text-sm" style={{color:'#8aad9d'}}>
              <a href={instaUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">인스타그램</a>
              <a href={kakaoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">카카오톡 채널</a>
              <Link href="/propose" className="hover:text-white transition-colors">협업 제안</Link>
            </div>
          </div>

          {/* 사업자 정보 */}
          <div className="text-xs leading-relaxed" style={{color:'#6a8a7a'}}>
            <p>상호명: 마실곰</p>
            <p className="mt-2">
              <Link href="/privacy" className="hover:text-white transition-colors underline underline-offset-2">개인정보처리방침</Link>
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t" style={{borderColor:'#24493a'}}>
          <p className="text-xs" style={{color:'#6a8a7a'}}>© 2026 마실곰. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
