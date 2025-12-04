import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '李月恩 - 个人简历',
  description: '李月恩的个人简历网站',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}

