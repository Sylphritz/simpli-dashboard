import bg from '@/assets/images/bg.webp'
import type { Metadata } from 'next'
import { JetBrains_Mono, Urbanist } from 'next/font/google'
import '@/assets/styles/globals.css'
import Image from 'next/image'

const urbanist = Urbanist({
  variable: '--font-urbanist',
  subsets: ['latin'],
})

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: `Sylphritz' Random Bullshit`,
  description: 'A collection of random tools and shit made by me, Sylphritz.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${urbanist.variable} ${jetBrainsMono.variable} h-full antialiased`}>
      <body className="relative min-h-full flex flex-col bg-black">
        <Image src={bg} alt="Background" className="absolute object-cover z-0 opacity-30" fill />
        <div className="relative backdrop-blur-xl flex flex-col">{children}</div>
      </body>
    </html>
  )
}
