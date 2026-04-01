/** Селекторы модуля users — переиспользуемые подписки без дублирования лямбд */

export const selectUsersList = (state) => state.users.list;
export const selectUsersLoading = (state) => state.users.loading;
export const selectUsersError = (state) => state.users.error;
export const selectFetchUsers = (state) => state.users.fetchUsers;
