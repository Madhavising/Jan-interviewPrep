import React from "react";

export default function Square({count}) {

  return (
    <>
    <button className="square" onClick={onSquareClick}>
      {count}
    </button>
    </>
  );
}