import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'ShelfSense - Reducing Food Waste, One Shelf at a Time',
  description: 'Youth-led initiative reducing food waste and feeding communities through smart inventory management and local partnerships.',
  keywords: 'food waste, sustainability, inventory management, community, Dubai, UAE',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
