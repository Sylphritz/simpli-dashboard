import { GlassPanelProps } from '@/components/ui/GlassPanel/types'
import { cn } from '@/utils/styleHelper'

export const GlassPanel = ({ children, className }: GlassPanelProps) => {
  return (
    <div
      className={cn(
        'px-6 py-3 bg-linear-to-br from-transparent to-white/10 rounded-xl border border-white/5 shadow-xs flex flex-col gap-4',
        className,
      )}
    >
      {children}
    </div>
  )
}
