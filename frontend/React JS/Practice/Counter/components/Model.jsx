import { useState } from "react";

const Text = () => {
  const [showModel, setShowModel] = useState(false);

  return (
    <>
      {} <p>This is the visible text!</p>
      <button onClick={() => setShowModel(!showModel)}></button>
    </>
  );
};

export default Text;
