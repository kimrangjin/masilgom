import Image from 'next/image'

export default function Footer() {
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || '#'
  const instaUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'

  return (
    <footer style={{background:'#183328'}} className="text-white">
      <div className="container-main py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          {/* 로고 + 링크 */}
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
              <a href={kakaoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">협업 제안</a>
            </div>
          </div>

          {/* 저작권 */}
          <p className="text-xs" style={{color:'#6a8a7a'}}>
            © 2026 마실곰. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
