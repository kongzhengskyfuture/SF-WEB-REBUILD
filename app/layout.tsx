import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Sky-Future',
    template: '%s | Sky-Future',
  },
  description: 'Sky-Future corporate website',
  // SEO 配置（待完善）
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://sky-future.com'),
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP', // 日语优先
    siteName: 'Sky-Future',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
