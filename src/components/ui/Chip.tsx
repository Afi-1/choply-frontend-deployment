import type { ButtonHTMLAttributes } from 'react'

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean
  dropdown?: boolean
}

export function Chip({ active, dropdown, children, className = '', ...props }: ChipProps) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold ${active ? 'bg-primary text-white' : 'bg-sand text-ink'} ${className}`}
      {...props}
    >
      {children}
      {dropdown && <span className="text-[10px]">▾</span>}
    </button>
  )
}