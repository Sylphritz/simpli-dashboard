import { Footer } from '@/app/(app)/_components/Footer'
import { Header } from '@/app/(app)/_components/Header'

export default function AppLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex flex-col w-full flex-1">{children}</main>
      <Footer />
    </div>
  )
}
