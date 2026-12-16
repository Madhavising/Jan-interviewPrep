import { useState } from "react";

export default function Button() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>+ (Plus)</button>
      <button onClick={() => setCount(count - 1)}>- (Minus)</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}
