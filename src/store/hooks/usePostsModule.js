import { useShallow } from "zustand/react/shallow";
import { useAppStore } from "../appStore";

export function usePostsModule() {
  return useAppStore(
    useShallow((state) => ({
      submitting: state.posts.submitting,
      error: state.posts.error,
      lastCreated: state.posts.lastCreated,
      createPost: state.posts.createPost,
      clearLastCreated: state.posts.clearLastCreated,
    })),
  );
}
