import { useCounterCount } from "./store";

const Num = () => {
  const count = useCounterCount();
  return <div>{count}</div>;
};

export default Num;
