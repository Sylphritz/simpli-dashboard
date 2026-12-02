import { ButtonProps } from '@/components/ui/Button/types'
import { cn } from '@/utils/styleHelper'
import Link from 'next/link'

export const Button = ({ className, children, ...props }: ButtonProps) => {
  return (
    <Link
      className={cn(
        'bg-linear-to-br from-transparent to-white/20 px-4 py-1.5 flex w-fit rounded-xl border border-white/10 hover:bg-white/5 active:bg-transparent hover:no-underline inset-shadow-sm shadow-sm font-light tracking-wider',
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  )
}
