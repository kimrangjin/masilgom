import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/react'
import PageTracker from '@/components/PageTracker'

export const metadata: Metadata = {
  title: '마실곰 | 인플루언서 공동구매 파트너',
  description: '취급 상품과 공구가를 확인하고 DM으로 상세내역을 받아보세요.',
  openGraph: {
    title: '마실곰 | 인플루언서 공동구매 파트너',
    description: '취급 상품과 공구가를 확인하고 DM으로 상세내역을 받아보세요.',
    type: 'website',
    url: 'https://www.masilgom.com',
    siteName: '마실곰',
  },
  twitter: {
    card: 'summary_large_image',
    title: '마실곰 | 인플루언서 공동구매 파트너',
    description: '취급 상품과 공구가를 확인하고 DM으로 상세내역을 받아보세요.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
        <PageTracker />
      </body>
    </html>
  )
}
