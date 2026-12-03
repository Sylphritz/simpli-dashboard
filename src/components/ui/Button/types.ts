import Link from 'next/link'
import { ComponentProps, ReactNode } from 'react'

export type ButtonSize = 'small' | 'medium' | 'large'
export type ButtonVariant = 'contained' | 'outlined' | 'text'

type BaseButtonProps = {
  size?: ButtonSize
  variant?: ButtonVariant
  leading?: ReactNode
  trailing?: ReactNode
  fullWidth?: boolean
}

export type ButtonAsLinkProps = BaseButtonProps & ComponentProps<typeof Link>

export type ButtonAsButtonProps = BaseButtonProps &
  ComponentProps<'button'> & {
    href?: never
  }

export type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps
