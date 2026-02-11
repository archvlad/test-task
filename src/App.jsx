import { UsersTable } from './components/UsersTable/UsersTable.jsx'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getUsers } from './api/usersApi.js'

const FILTERABLE_FIELDS = ['lastName', 'firstName', 'maidenName', 'age', 'gender', 'phone']

const initialFilters = Object.fromEntries(FILTERABLE_FIELDS.map((f) => [f, '']))

function applyFilters(users, filters) {
  if (!users?.length) return []
  return users.filter((user) =>
    FILTERABLE_FIELDS.every((field) => {
      const filterVal = (filters[field] ?? '').trim()
      if (!filterVal) return true
      const userVal = field === 'age' ? String(user.age ?? '') : (user[field] ?? '')
      return String(userVal).toLowerCase().includes(filterVal.toLowerCase())
    })
  )
}

function applySort(users, sort) {
  if (!users?.length || !sort?.field || !sort?.direction) return users
  const dir = sort.direction === 'asc' ? 1 : -1
  return [...users].sort((a, b) => {
    let aVal = a[sort.field]
    let bVal = b[sort.field]
    if (typeof aVal === 'string') aVal = aVal.toLowerCase()
    if (typeof bVal === 'string') bVal = bVal.toLowerCase()
    if (aVal < bVal) return -dir
    if (aVal > bVal) return dir
    return 0
  })
}

function App() {
  const [allUsers, setAllUsers] = useState([])
  const [sort, setSort] = useState({ field: null, direction: null })
  const [filters, setFilters] = useState(initialFilters)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getUsers({
        limit: 0,
        skip: 0,
      })

      setAllUsers(data.users ?? [])
    } catch (e) {
      setError(e.message || 'Не удалось загрузить пользователей')
    } finally {
      setLoading(false)
    }
  }, [])

  const { users, totalPages, totalItems } = useMemo(() => {
    let list = allUsers
    list = applyFilters(list, filters)
    list = applySort(list, sort)

    const totalItems = list.length
    const totalPages = Math.ceil(totalItems / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const paginatedUsers = list.slice(startIndex, endIndex)

    return {
      users: paginatedUsers,
      totalPages,
      totalItems
    }
  }, [allUsers, filters, sort, currentPage, itemsPerPage])

  function handleSortChange(newSort) {
    setSort(newSort)
  }

  function handleFilterChange(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }))
    setCurrentPage(1)
  }

  function handlePageChange(page) {
    setCurrentPage(page)
  }

  function handleItemsPerPageChange(newItemsPerPage) {
    setItemsPerPage(newItemsPerPage)
    setCurrentPage(1)
  }

  useEffect(() => {
    loadUsers()
  }, [])

  return (
    <main>
      <section style={{ marginBottom: '1.5rem' }}>
        <UsersTable
          users={users}
          loading={loading}
          error={error}
          sort={sort}
          filters={filters}
          onSortChange={handleSortChange}
          onFilterChange={handleFilterChange}
          onRetry={() => loadUsers()}
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </section>
    </main>
  )
}

export default App
