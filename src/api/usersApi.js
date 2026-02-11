const BASE_URL = 'https://dummyjson.com/users'

export async function getUsers({ limit = 0, skip = 0, sortBy, order } = {}) {
  const params = new URLSearchParams()

  if (limit != null) params.set('limit', limit)
  if (skip) params.set('skip', skip)
  if (sortBy) params.set('sortBy', sortBy)
  if (order) params.set('order', order)

  const url = `${BASE_URL}?${params.toString()}`
  const res = await fetch(url)

  if (!res.ok) {
    throw new Error('Не удалось загрузить пользователей')
  }

  const data = await res.json()
  return data
}

