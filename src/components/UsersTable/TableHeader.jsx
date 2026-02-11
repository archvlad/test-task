import { SortableFilterableHeader } from './SortableFilterableHeader'

export function TableHeader({ filters, onSortChange, onFilterChange }) {
  return (
    <thead>
      <tr>
        <SortableFilterableHeader
          label="Фамилия"
          field="lastName"
          filterValue={filters?.lastName}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
        />
        <SortableFilterableHeader
          label="Имя"
          field="firstName"
          filterValue={filters?.firstName}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
        />
        <SortableFilterableHeader
          label="Отчество"
          field="maidenName"
          filterValue={filters?.maidenName}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
        />
        <SortableFilterableHeader
          label="Возраст"
          field="age"
          filterValue={filters?.age}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
        />
        <SortableFilterableHeader
          label="Пол"
          field="gender"
          filterValue={filters?.gender}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
        />
        <SortableFilterableHeader
          label="Номер телефона"
          field="phone"
          filterValue={filters?.phone}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
        />
        <th>Email</th>
        <th>Страна</th>
        <th>Город</th>
      </tr>
    </thead>
  )
}

