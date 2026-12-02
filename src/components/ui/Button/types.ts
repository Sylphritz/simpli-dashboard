import Link from 'next/link'
import { ComponentProps, ReactNode } from 'react'

export type ButtonProps = ComponentProps<typeof Link> & {
  size?: 'small' | 'medium' | 'large'
  variant?: 'contained' | 'outlined' | 'text'
  leading?: ReactNode
  trailing?: ReactNode
}
