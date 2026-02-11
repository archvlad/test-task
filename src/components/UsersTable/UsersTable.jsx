import { useState } from "react";
import { TableHeader } from "./TableHeader";
import { TableBody } from "./TableBody";
import { Pagination } from "./Pagination";
import { UserModal } from "../UserModal/UserModal";

export function UsersTable({
  users,
  loading,
  error,
  filters,
  onSortChange,
  onFilterChange,
  onRetry,
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange
}) {
  const [selectedUser, setSelectedUser] = useState(null);

  if (loading) {
    return <p>Загрузка пользователей...</p>
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={onRetry}>Повторить загрузку</button>
      </div>
    )
  }

  return (
    <div className="users-table-wrapper">
      <table className="users-table">
        <TableHeader
          filters={filters}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
        />
        <TableBody
          users={users}
          onRowClick={setSelectedUser}
        />
      </table>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        itemsPerPage={itemsPerPage}
        onPageChange={onPageChange}
        onItemsPerPageChange={onItemsPerPageChange}
      />
      <UserModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  )
}

