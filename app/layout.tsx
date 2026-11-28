import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: '마실곰 | 투표로 소싱하는 공동구매',
  description: '원하는 상품에 투표하면 마실곰이 제조사와 협의해 공동구매로 열어드립니다.',
  openGraph: {
    title: '마실곰 | 투표로 소싱하는 공동구매',
    description: '원하는 상품에 투표하면 마실곰이 제조사와 협의해 공동구매로 열어드립니다.',
    type: 'website',
    url: 'https://www.masilgom.com',
    siteName: '마실곰',
  },
  twitter: {
    card: 'summary_large_image',
    title: '마실곰 | 투표로 소싱하는 공동구매',
    description: '원하는 상품에 투표하면 마실곰이 제조사와 협의해 공동구매로 열어드립니다.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col bg-cream">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
