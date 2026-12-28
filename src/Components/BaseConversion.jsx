import React, { useState, useEffect, useContext } from "react";
import SubmitButton from "./SubmitButton.jsx";
import "./Component.css";
import { ErrorContext } from "../Contexts/ErrorContext.jsx";
import {
  getUserInput,
  selectAChoice1,
  selectAChoice2,
  convertInputToSelectedBase,
} from "../Functions/baseConversion.js";

const BaseConversion = (props) => {
  const [baseConversionState, setbaseConversionState] = useState({
    userInput: "",
    baseId1: 2,
    baseId2: 2,
    baseConversionOutput: "",
    isErrorPresent: false,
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
      <form className="component">
        <div className="componentTitle inputFieldMargin">
          <h3 className="componentName">Base Conversion</h3>
          <span onClick={props.handleClick}>
            <i className="bi bi-x-square"></i>
          </span>
        </div>

        <div className="inputFieldMargin">
          <div>
            <label htmlFor="selectForm">Convert From</label>
          </div>
          <select
            onChange={(e) =>
              selectAChoice1(e, baseConversionState, setbaseConversionState)
            }
            className="inputFieldWidth inputFieldPadding"
            id="selectForm"
          >
            <option id="option1" value="Base 2 (Binary)">
              Base 2 (Binary)
            </option>
            <option id="option2" value="Base 8 (Octal)">
              Base 8 (Octal)
            </option>
            <option id="option3" value="Base 10 (Decimal)">
              Base 10 (Decimal)
            </option>
            <option id="option4" value="Base 16 (Hexadecimal)">
              Base 16 (Hexadecimal)
            </option>
          </select>
        </div>

        <div className="inputFieldMargin">
          <div>
            <label htmlFor="selectForm">Convert To</label>
          </div>
          <select
            onChange={(e) =>
              selectAChoice2(e, baseConversionState, setbaseConversionState)
            }
            className="inputFieldWidth inputFieldPadding"
            id="selectForm"
          >
            <option id="option1" value="Base 2 (Binary)">
              Base 2 (Binary)
            </option>
            <option id="option2" value="Base 8 (Octal)">
              Base 8 (Octal)
            </option>
            <option id="option3" value="Base 10 (Decimal)">
              Base 10 (Decimal)
            </option>
            <option id="option4" value="Base 16 (Hexadecimal)">
              Base 16 (Hexadecimal)
            </option>
          </select>
        </div>

        <div className="inputFieldMargin">
          <div>
            <label htmlFor="inputField1">Number</label>
          </div>
          <input
            type="text"
            className="inputFieldWidth inputFieldPadding"
            id="inputfield1"
            onChange={(e) =>
              getUserInput(e, baseConversionState, setbaseConversionState)
            }
          />
        </div>
        <div className="inputFieldMargin">
          <div className="">
            <div className="outputAreastyle">
              <div>
                <label htmlFor="conversionOutputArea">Conversion</label>
              </div>
              <textarea
                className="inputFieldWidth"
                id="conversionOutputArea"
                rows="3"
                value={baseConversionState.baseConversionOutput}
                disabled
              ></textarea>
            </div>
          </div>
        </div>

        <SubmitButton
          inputName="Convert"
          handleClick={() =>
            convertInputToSelectedBase(
              baseConversionState.userInput,
              baseConversionState.baseId1,
              baseConversionState.baseId2,
              baseConversionState,
              setbaseConversionState,
              handleError,
            )
          }
        />
      </form>
    </>
  );
};

export default BaseConversion;
