import { ButtonProps } from '@/components/ui/Button/types'
import { cn } from '@/utils/styleHelper'
import Link from 'next/link'

export const Button = ({ className, children, leading, trailing, ...props }: ButtonProps) => {
  return (
    <Link
      className={cn(
        'bg-linear-to-br from-transparent to-white/20 px-4 py-1.5 flex items-center gap-2 w-fit rounded-xl border border-white/10 hover:bg-white/5 active:bg-transparent hover:no-underline inset-shadow-sm shadow-sm font-light tracking-wider',
        className,
      )}
      {...props}
    >
      {leading}
      {children}
      {trailing}
    </Link>
  )
}
