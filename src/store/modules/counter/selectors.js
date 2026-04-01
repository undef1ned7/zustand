/** @param {*} state */
export const selectCounterCount = (state) => state.counter.count;

/** Стабильный объект экшенов — удобно оборачивать в useShallow */
export const selectCounterActions = (state) => ({
  increase: state.counter.increase,
  decrease: state.counter.decrease,
  increaseBy: state.counter.increaseBy,
  decreaseBy: state.counter.decreaseBy,
  reset: state.counter.reset,
});
