export function UserModal({ user, onClose }) {
  if (!user) return null

  const fullName = `${user.lastName ?? ''} ${user.firstName ?? ''} ${user.maidenName ?? ''}`.trim()
  const address = user.address ?? {}

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(event) => {
          event.stopPropagation()
        }}
      >
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Закрыть"
        >
          ×
        </button>

        <div className="modal__header">
          {user.image && (
            <img
              src={user.image}
              alt={fullName || 'Аватар пользователя'}
              className="modal__avatar"
            />
          )}
          <div className="modal__title-wrapper">
            <h2 className="modal__title">{fullName || 'Пользователь'}</h2>
            {user.age != null && (
              <p className="modal__subtitle">
                Возраст: <span>{user.age} лет</span>
              </p>
            )}
          </div>
        </div>

        <div className="modal__body">
          <div className="modal__section">
            <h3 className="modal__section-title">Контакты</h3>
            <dl className="modal__list">
              {user.phone && (
                <div className="modal__list-item">
                  <dt>Телефон</dt>
                  <dd>{user.phone}</dd>
                </div>
              )}
              {user.email && (
                <div className="modal__list-item">
                  <dt>Email</dt>
                  <dd>{user.email}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="modal__section">
            <h3 className="modal__section-title">Адрес</h3>
            <dl className="modal__list">
              {address.country && (
                <div className="modal__list-item">
                  <dt>Страна</dt>
                  <dd>{address.country}</dd>
                </div>
              )}
              {address.city && (
                <div className="modal__list-item">
                  <dt>Город</dt>
                  <dd>{address.city}</dd>
                </div>
              )}
              {address.address && (
                <div className="modal__list-item">
                  <dt>Адрес</dt>
                  <dd>{address.address}</dd>
                </div>
              )}
              {address.postalCode && (
                <div className="modal__list-item">
                  <dt>Почтовый индекс</dt>
                  <dd>{address.postalCode}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="modal__section">
            <h3 className="modal__section-title">Дополнительно</h3>
            <dl className="modal__list">
              {user.height != null && (
                <div className="modal__list-item">
                  <dt>Рост</dt>
                  <dd>{user.height} см</dd>
                </div>
              )}
              {user.weight != null && (
                <div className="modal__list-item">
                  <dt>Вес</dt>
                  <dd>{user.weight} кг</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}

