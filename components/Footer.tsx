export default function Footer() {
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'
  const kakaoUrl = process.env.NEXT_PUBLIC_KAKAO_URL || '#'

  return (
    <footer className="bg-card border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col items-center gap-6">
          <p className="text-green font-bold text-xl">마실곰</p>

          <div className="flex gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-opacity hover:opacity-90"
              style={{background:'linear-gradient(135deg,#833ab4,#fd1d1d,#fcaf45)'}}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              인스타그램
            </a>

            <a
              href={kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#FEE500] hover:bg-[#f0d800] text-[#3C1E1E] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3C6.477 3 2 6.701 2 11.249c0 2.916 1.878 5.482 4.717 6.993L5.6 21.5a.5.5 0 00.73.544l4.14-2.75A11.9 11.9 0 0012 19.5c5.523 0 10-3.701 10-8.251S17.523 3 12 3z" />
              </svg>
              카카오톡 채널
            </a>
          </div>

          <p className="text-gray-400 text-xs">© 2026 마실곰. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
