import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Jeevesh Singale | AI-First Software Engineer & Data Analyst',
  description: 'Portfolio of Jeevesh Singale - AI-First Software Engineer specializing in Gen AI, ML, Data Engineering, and Cloud Solutions',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
