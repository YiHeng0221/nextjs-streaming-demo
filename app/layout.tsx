import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Next.js Streaming Rendering Demo',
  description: 'Streaming SSR with React Suspense and the App Router.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <strong>⚡ Streaming Demo</strong>
          <Link href="/">Streaming</Link>
          <Link href="/blocking">Blocking (contrast)</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
