import { useShallow } from "zustand/react/shallow";
import { useAppStore } from "../appStore";

/**
 * Один подписчик на слайс users: shallow-сравнение объекта,
 * без лишних ререндеров при изменении counter/posts.
 */
export function useUsersModule() {
  return useAppStore(
    useShallow((state) => ({
      list: state.users.list,
      loading: state.users.loading,
      error: state.users.error,
      fetchUsers: state.users.fetchUsers,
    })),
  );
}
