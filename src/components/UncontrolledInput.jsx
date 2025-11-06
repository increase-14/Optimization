import React, { useRef } from "react";

const UncontrolledInput = () => {
  const inputRef = useRef();

  const handleClick = () => {
    alert(inputRef.current.value);
  };
  return (
    <div>
      <input ref={inputRef} placeholder="Ismingizni yozing" />
      <button onClick={handleClick}>Add</button>
    </div>
  );
};

export default UncontrolledInput;
