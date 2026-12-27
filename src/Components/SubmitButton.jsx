import React from "react";
import "./Component.css";

const SubmitButton = (props) => {
  return (
    <div className="submitButtonComponent">
      <button
        type="button"
        className="button submitButtonColor"
        onClick={props.handleClick}
      >
        {props.inputName}
      </button>
    </div>
  );
};

export default SubmitButton;
