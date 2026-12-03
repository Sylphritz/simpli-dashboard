import { BUTTON_SIZE, BUTTON_VARIANT } from '@/components/ui/Button/constants'
import { ButtonAsLinkProps, ButtonProps } from '@/components/ui/Button/types'
import { cn } from '@/utils/styleHelper'
import Link from 'next/link'

const isLinkProps = (props: ButtonProps): props is ButtonAsLinkProps => props.href !== undefined

export const Button = (props: ButtonProps) => {
  const buttonClasses = cn(
    'flex items-center gap-2 rounded-xl hover:no-underline font-light tracking-wider shadow-sm/20 transition-colors duration-150 text-center',
    props.fullWidth ? 'w-full' : 'w-fit',
    BUTTON_VARIANT[props.variant ?? 'contained'],
    BUTTON_SIZE[props.size ?? 'medium'],
    props.className,
  )

  const childrenClasses = cn('flex-1 w-full')
  const leadingClasses = cn('flex-none flex items-center', props.leading && '-ml-1')
  const trailingClasses = cn('flex-none flex items-center', props.trailing && '-mr-1')

  if (isLinkProps(props)) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { className, children, leading, trailing, variant, size, fullWidth, ...linkProps } = props

    return (
      <Link className={buttonClasses} {...linkProps}>
        {leading && <div className={leadingClasses}>{leading}</div>}
        <div className={childrenClasses}>{children}</div>
        {trailing && <div className={trailingClasses}>{trailing}</div>}
      </Link>
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { className, children, leading, trailing, variant, size, fullWidth, ...buttonProps } = props

  return (
    <button className={buttonClasses} {...buttonProps}>
      {leading && <div className={leadingClasses}>{leading}</div>}
      <div className={childrenClasses}>{children}</div>
      {trailing && <div className={trailingClasses}>{trailing}</div>}
    </button>
  )
}
