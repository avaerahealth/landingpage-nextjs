import * as Headless from '@headlessui/react'
import { clsx } from 'clsx'
import { Link } from './link'

const variants = {
  primary: clsx(
    'inline-flex items-center justify-center px-4 py-[calc(--spacing(2)-1px)]',
    'rounded-full border border-transparent bg-[#2F6F91] shadow-md',
    'text-base font-medium whitespace-nowrap text-white',
    'data-disabled:bg-[#2F6F91] data-disabled:opacity-40 data-hover:bg-[#285F7C]',
  ),
  secondary: clsx(
    'relative inline-flex items-center justify-center px-4 py-[calc(--spacing(2)-1px)]',
    'rounded-full border border-transparent bg-[#F7F3EE] shadow-md ring-1 ring-[#8FAF9D]/30',
    'after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_2px_1px_#ffffff4d]',
    'text-base font-medium whitespace-nowrap text-[#1F3342]',
    'data-disabled:bg-[#F7F3EE] data-disabled:opacity-40 data-hover:bg-[#F2ECE4]',
  ),
  outline: clsx(
    'inline-flex items-center justify-center px-2 py-[calc(--spacing(1.5)-1px)]',
    'rounded-lg border border-transparent shadow-sm ring-1 ring-[#2F6F91]/15',
    'text-sm font-medium whitespace-nowrap text-[#1F3342]',
    'data-disabled:bg-transparent data-disabled:opacity-40 data-hover:bg-[#EAF4FA]',
  ),
}

type ButtonProps = {
  variant?: keyof typeof variants
} & (
  | React.ComponentPropsWithoutRef<typeof Link>
  | (Headless.ButtonProps & { href?: undefined })
)

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonProps) {
  className = clsx(className, variants[variant])

  if (typeof props.href === 'undefined') {
    return <Headless.Button {...props} className={className} />
  }

  return <Link {...props} className={className} />
}
