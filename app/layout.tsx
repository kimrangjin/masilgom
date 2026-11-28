import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: '마실곰 | 소비자 수요 기반 공동구매',
  description: '마실곰이 소싱합니다. 원하는 상품에 투표해 주세요.',
  openGraph: {
    title: '마실곰 | 소비자 수요 기반 공동구매',
    description: '마실곰이 소싱합니다. 원하는 상품에 투표해 주세요.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
