import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'soft'
  size?: 'md' | 'sm'
  block?: boolean
}

const variants = {
  primary: 'bg-primary text-white enabled:hover:bg-primary-dark',
  soft: 'bg-sand text-ink enabled:hover:bg-sand-dark',
}
const sizes = {
  md: 'rounded-field px-5 py-3.5 text-[15px]',
  sm: 'rounded-full px-3 py-1.5 text-[13px]',
}

export function Button({ variant = 'primary', size = 'md', block, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-bold transition enabled:active:scale-[.98] disabled:cursor-not-allowed disabled:bg-sand disabled:text-muted ${variants[variant]} ${sizes[size]} ${block ? 'w-full' : ''} ${className}`}
      {...props}
    />
  )
}