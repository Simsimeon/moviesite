import React from "react";

const Errormessage = ({ message }) => {
  return (
    <p className="error">
      <span>💀</span>
      {message}
    </p>
  );
};

export default Errormessage;
