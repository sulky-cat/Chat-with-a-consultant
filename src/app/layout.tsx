import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Provider from './providers'

const geistSans = Geist({
   variable: '--font-geist-sans',
   subsets: ['latin'],
})

const geistMono = Geist_Mono({
   variable: '--font-geist-mono',
   subsets: ['latin'],
})

export const metadata: Metadata = {
   title: 'Тестовое задание',
   description: 'Делалось с любовью',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
   return (
      <html
         lang="ru"
         className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
         <body className="h-dvh bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
            <Provider>{children}</Provider>
         </body>
      </html>
   )
}
