import axios from "axios";
import { JSON_PLACEHOLDER_BASE } from "../../../api/jsonPlaceholder";
import { getRequestErrorMessage, isCanceledError } from "../../utils/axiosError";

const USERS_URL = `${JSON_PLACEHOLDER_BASE}/users`;

/** Отмена предыдущего GET при повторном вызове (гонки запросов). */
let usersFetchAbort = null;

export function createUsersSlice(set) {
  return {
    list: [],
    loading: false,
    error: null,

    fetchUsers: async () => {
      usersFetchAbort?.abort();
      usersFetchAbort = new AbortController();
      const { signal } = usersFetchAbort;

      set((state) => {
        state.users.loading = true;
        state.users.error = null;
      });
      try {
        const { data } = await axios.get(USERS_URL, { signal });
        set((state) => {
          state.users.list = Array.isArray(data) ? data : [];
          state.users.loading = false;
        });
      } catch (err) {
        if (isCanceledError(err)) return;
        const message = getRequestErrorMessage(
          err,
          "Не удалось загрузить данные",
        );
        set((state) => {
          state.users.error = message;
          state.users.loading = false;
        });
      }
    },
  };
}
