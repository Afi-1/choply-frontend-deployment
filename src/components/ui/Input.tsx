import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

const field =
  'w-full rounded-field bg-sand px-4 py-3.5 text-ink outline-none placeholder:text-muted focus:bg-white focus:ring-2 focus:ring-primary'

type InputProps = InputHTMLAttributes<HTMLInputElement> & { search?: boolean }

export function Input({ search, className = '', ...props }: InputProps) {
  const input = <input className={`${field} ${search ? 'pl-11' : ''} ${className}`} {...props} />
  if (!search) return input
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-muted" />
      {input}
    </div>
  )
}

export function TextArea({ className = '', ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${field} min-h-21 resize-y ${className}`} {...props} />
}