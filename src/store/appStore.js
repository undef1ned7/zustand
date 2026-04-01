import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { createCounterSlice } from "./modules/counter/createCounterSlice";
import { createPostsSlice } from "./modules/posts/createPostsSlice";
import { createUsersSlice } from "./modules/users/createUsersSlice";

const isDev = process.env.NODE_ENV === "development";

/**
 * Порядок middleware: снаружи persist → devtools → immer (внутреннее состояние).
 * persist.partialize — в storage только counter; users/posts не кэшируем.
 */
export const useAppStore = create(
  persist(
    devtools(
      immer((set, get) => ({
        counter: createCounterSlice(set, get),
        users: createUsersSlice(set, get),
        posts: createPostsSlice(set, get),
      })),
      {
        name: "app-store",
        enabled: isDev,
      },
    ),
    {
      name: "app-storage",
      version: 1,
      partialize: (state) => ({ counter: state.counter }),
    },
  ),
);

/** Vanilla API: тесты, подписки вне React, инициализация */
export const getAppState = () => useAppStore.getState();
export const subscribeApp = useAppStore.subscribe;
