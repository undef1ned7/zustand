/**
 * Модуль счётчика: состояние и экшены изолированы в своём слайсе.
 * В корневом сторе доступны как state.counter.*
 */
export function createCounterSlice(set) {
  return {
    count: 0,
    increase: () =>
      set((state) => {
        state.counter.count++;
      }),
    decrease: () =>
      set((state) => {
        state.counter.count--;
      }),
    increaseBy: (value) =>
      set((state) => {
        state.counter.count += value;
      }),
    decreaseBy: (value) =>
      set((state) => {
        state.counter.count -= value;
      }),
    reset: () =>
      set((state) => {
        state.counter.count = 0;
      }),
  };
}
