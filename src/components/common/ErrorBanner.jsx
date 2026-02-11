export function ErrorBanner({ message }) {
  if (!message) return null

  return (
    <div
      style={{
        padding: '0.75rem 1rem',
        margin: '1rem 0',
        borderRadius: '4px',
        backgroundColor: '#ffe5e5',
        color: '#a10000',
      }}
    >
      {message}
    </div>
  )
}

