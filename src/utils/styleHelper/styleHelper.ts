import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...args: (string | undefined)[]) => {
  return twMerge(clsx(args))
}
