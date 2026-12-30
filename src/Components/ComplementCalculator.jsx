import React, { useState, useEffect, useContext } from "react";
import SubmitButton from "./SubmitButton.jsx";
import "./Component.css";
import { ErrorContext } from "../Contexts/ErrorContext.jsx";
import {
  getUserInput,
  calculateComplements,
} from "../Functions/complementCalculator.js";

const ComplementCalculator = (props) => {
  const [complementCalculatorState, setcomplementCalculatorState] = useState({
    binaryNumber: "",
    complement1: "",
    complement2: "",
  });

  const [error, setError] = useContext(ErrorContext);

  const handleError = (errorMessage = "") => {
    setError((currentState) => ({
      ...currentState,
      isErrorPresent: true,
      errorMessage: errorMessage,
    }));
  };

  useEffect(() => {
    let timerId = setTimeout(() => {
      setError((currentState) => ({ ...currentState, isErrorPresent: false }));
    }, 2000);
    return () => clearTimeout(timerId);
  }, [error]);

  return (
    <>
      <form className="component inputFormBaseConversion">
        <div className="componentTitle inputFieldMargin">
          <h3 className="componentName">Complement</h3>
          <span onClick={props.handleClick}>
            <i className="bi bi-x-square"></i>
          </span>
        </div>

        <div className="form-group mt-2">
          <div>
            <label htmlFor="inputField1">Binary Number</label>
          </div>
          <input
            type="text"
            className="inputFieldWidth inputFieldPadding"
            id="inputfield1"
            onChange={(e) =>
              getUserInput(
                e,
                complementCalculatorState,
                setcomplementCalculatorState,
              )
            }
          />
        </div>
        <div className="complementInputFieldGroupMargin">
          <div className="inputFieldMargin">
            <div className="">
              <div className="outputAreastyle">
                <div>
                  <label htmlFor="conversionOutputArea">1's Complement</label>
                </div>
                <textarea
                  className="inputFieldWidth"
                  id="conversionOutputArea"
                  rows="3"
                  value={complementCalculatorState.complement1}
                  disabled
                ></textarea>
              </div>
            </div>
          </div>
          <div className="inputFieldMargin">
            <div className="">
              <div className="outputAreastyle">
                <div>
                  <label htmlFor="conversionOutputArea">2's Complement</label>
                </div>
                <textarea
                  className="inputFieldWidth"
                  id="conversionOutputArea"
                  rows="3"
                  value={complementCalculatorState.complement2}
                  disabled
                ></textarea>
              </div>
            </div>
          </div>
        </div>
        <SubmitButton
          inputName="Convert"
          handleClick={() =>
            calculateComplements(
              complementCalculatorState,
              setcomplementCalculatorState,
              handleError,
            )
          }
        />
      </form>
    </>
  );
};

export default ComplementCalculator;
