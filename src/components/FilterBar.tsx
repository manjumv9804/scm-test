import clsx from 'clsx'
import type { FilterType } from '../types/todo'

interface FilterBarProps {
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-slate-500 sm:text-sm">
        <span className="font-semibold text-slate-700">{activeCount}</span>{' '}
        {activeCount === 1 ? 'item' : 'items'} left
      </p>

      <div className="flex items-center justify-center gap-1 rounded-xl bg-slate-100 p-1">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => onFilterChange(key)}
            className={clsx(
              'rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm',
              filter === key
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="text-xs font-medium text-slate-500 transition hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
      >
        Clear completed
      </button>
    </div>
  )
}
