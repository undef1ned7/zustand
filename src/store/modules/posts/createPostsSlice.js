import axios from "axios";
import { JSON_PLACEHOLDER_BASE } from "../../../api/jsonPlaceholder";
import { getRequestErrorMessage, isCanceledError } from "../../utils/axiosError";

const POSTS_URL = `${JSON_PLACEHOLDER_BASE}/posts`;

let createPostAbort = null;

export function createPostsSlice(set) {
  return {
    submitting: false,
    error: null,
    lastCreated: null,

    /**
     * @param {{ title: string; body: string; userId?: number }} payload
     */
    createPost: async (payload) => {
      createPostAbort?.abort();
      createPostAbort = new AbortController();
      const { signal } = createPostAbort;

      const { title, body, userId = 1 } = payload;
      set((state) => {
        state.posts.submitting = true;
        state.posts.error = null;
      });
      try {
        const { data } = await axios.post(
          POSTS_URL,
          {
            title: title.trim(),
            body: body.trim(),
            userId,
          },
          { signal },
        );
        set((state) => {
          state.posts.lastCreated = data;
          state.posts.submitting = false;
        });
      } catch (err) {
        if (isCanceledError(err)) return;
        const message = getRequestErrorMessage(
          err,
          "Не удалось отправить POST",
        );
        set((state) => {
          state.posts.error = message;
          state.posts.submitting = false;
        });
      }
    },

    clearLastCreated: () =>
      set((state) => {
        state.posts.lastCreated = null;
      }),
  };
}
