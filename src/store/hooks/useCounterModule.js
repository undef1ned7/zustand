import { useShallow } from "zustand/react/shallow";
import { useAppStore } from "../appStore";
import { selectCounterActions, selectCounterCount } from "../modules/counter/selectors";

/** Только число — минимальные ре-рендеры в дочерних компонентах. */
export function useCounterCount() {
  return useAppStore(selectCounterCount);
}

/** Экшены счётчика — стабильные ссылки, shallow не триггерит лишних обновлений. */
export function useCounterActions() {
  return useAppStore(useShallow(selectCounterActions));
}
