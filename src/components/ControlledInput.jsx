import React, { useState } from "react";

const ControlledInput = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ismingizni yozing"
      />
      <p>Ism: {name}</p>
    </div>
  );
};

export default ControlledInput;
