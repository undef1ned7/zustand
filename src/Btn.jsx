import { useState } from "react";
import { useCounterActions } from "./store";

const Btn = () => {
  const { increase, decrease, increaseBy, decreaseBy, reset } = useCounterActions();

  const [fields, setFields] = useState({
    increaseBy: "",
    decreaseBy: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <button type="button" onClick={increase}>
        Increase
      </button>
      <button type="button" onClick={decrease}>
        Decrease
      </button>{" "}
      <br />
      <input
        type="text"
        name="increaseBy"
        value={fields.increaseBy}
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => {
          increaseBy(Number(fields.increaseBy));
          setFields((prev) => ({ ...prev, increaseBy: "" }));
        }}
      >
        Add
      </button>{" "}
      <br />
      <input
        type="text"
        name="decreaseBy"
        value={fields.decreaseBy}
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => {
          decreaseBy(Number(fields.decreaseBy));
          setFields((prev) => ({ ...prev, decreaseBy: "" }));
        }}
      >
        Subtract
      </button>{" "}
      <br />
      <button type="button" onClick={reset}>
        reset
      </button>
    </div>
  );
};

export default Btn;
