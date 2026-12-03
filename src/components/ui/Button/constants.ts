import { ButtonSize, ButtonVariant } from '@/components/ui/Button/types'

export const BUTTON_VARIANT: Record<ButtonVariant, string> = {
  contained:
    'bg-linear-to-br from-transparent to-white/20 border border-white/10 hover:bg-white/5 active:bg-transparent inset-shadow-sm',
  outlined: 'border-t border-white/20 hover:bg-white/5 active:bg-black/5',
  text: 'shadow-none border border-transparent hover:bg-linear-to-br hover:from-transparent hover:to-white/20 hover:border-white/10 hover:active:bg-transparent hover:inset-shadow-sm',
}

export const BUTTON_SIZE: Record<ButtonSize, string> = {
  small: 'px-3 py-1.5 text-sm gap-2',
  medium: 'px-5 py-2 gap-3',
  large: 'px-6 py-2 text-lg gap-3',
}
