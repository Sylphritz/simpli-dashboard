import { NavBar } from '@/app/(app)/_components/NavBar'
import { GlassPanel } from '@/components/ui/GlassPanel'

export const Header = () => {
  return (
    <header className="flex gap-6 items-baseline justify-start p-4">
      <GlassPanel className="flex-row gap-6 items-baseline justify-start">
        <h1 className="text-xl font-semibold uppercase tracking-tight text-transparent bg-clip-text bg-linear-to-br from-white to-red-500">
          Random Bullshit<small className="text-lg">, GO!</small>
        </h1>
        <div>
          <NavBar />
        </div>
      </GlassPanel>
    </header>
  )
}
