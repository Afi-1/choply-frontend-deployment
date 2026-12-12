interface AvailabilityBadgeProps {
  isAvailable: boolean
  className?: string
}

export function AvailabilityBadge({ isAvailable, className = '' }: AvailabilityBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        isAvailable ? 'bg-[#E7F4EC] text-success' : 'bg-primary-soft text-primary-dark'
      } ${className}`}
    >
      <span
        className={`size-1.5 rounded-full ${isAvailable ? 'bg-success' : 'bg-primary'}`}
        aria-hidden="true"
      />
      {isAvailable ? 'Available' : 'Unavailable'}
    </span>
  )
}
