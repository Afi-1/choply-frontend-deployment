import { Chip } from '../../../components/ui'

interface CategoryFilterProps {
  categories: string[]
  selected: string
  availableOnly: boolean
  onSelect: (category: string) => void
  onAvailableOnlyChange: (value: boolean) => void
}

export function CategoryFilter({
  categories,
  selected,
  availableOnly,
  onSelect,
  onAvailableOnlyChange,
}: CategoryFilterProps) {
  return (
    <div>
      <div className="ch-scroll-x pb-1">
        {categories.map((category) => (
          <Chip
            key={category}
            active={category === selected}
            aria-pressed={category === selected}
            onClick={() => onSelect(category)}
          >
            {category}
          </Chip>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="ch-meta">Tap a category to narrow the menu.</p>
        <Chip
          active={availableOnly}
          role="switch"
          aria-checked={availableOnly}
          onClick={() => onAvailableOnlyChange(!availableOnly)}
        >
          <span aria-hidden="true">{availableOnly ? '✓' : '○'}</span>
          Available only
        </Chip>
      </div>
    </div>
  )
}
