import type { ReactNode } from 'react'
import './globals.css'

export const metadata = {
  title: 'takamichi sakamoto — Portfolio',
  description: 'AIを活用したWeb制作とDX支援を展開する合同会社Updateの代表ポートフォリオ',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  )
}
