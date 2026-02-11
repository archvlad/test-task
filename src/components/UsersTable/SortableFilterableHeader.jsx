export function SortableFilterableHeader({ label, field, onSortChange, filterValue, onFilterChange }) {
  return (
    <th>
      <div className="sortable-header">
        <span className="sortable-header__label">{label}</span>
        <input
          type="text"
          className="sortable-header__filter"
          placeholder="Фильтр..."
          value={filterValue ?? ''}
          onChange={(e) => onFilterChange?.(field, e.target.value)}
          aria-label={`Фильтр по полю "${label}"`}
        />
        <div className="sortable-header__buttons">
          <button
            type="button"
            className="sortable-header__btn"
            onClick={() => onSortChange({ field, direction: 'asc' })}
            aria-label={`Сортировать "${label}" по возрастанию`}
          >
            ▲
          </button>
          <button
            type="button"
            className="sortable-header__btn"
            onClick={() => onSortChange({ field, direction: 'desc' })}
            aria-label={`Сортировать "${label}" по убыванию`}
          >
            ▼
          </button>
          <button
            type="button"
            className="sortable-header__btn sortable-header__btn--reset"
            onClick={() => onSortChange({ field: null, direction: null })}
            aria-label={`Сбросить сортировку для "${label}"`}
          >
            ×
          </button>
        </div>
      </div>
    </th>
  )
}
