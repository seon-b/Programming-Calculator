import React, { useState, useEffect, useContext } from "react";
import SubmitButton from "./SubmitButton";
import "./Component.css";
import { ErrorContext } from "../Contexts/ErrorContext";
import {
  calculate,
  changeSubmitButton1,
  changeSubmitButton2,
  changeSubmitButton3,
  changeSubmitButton4,
  getInputData1,
  getInputData2,
} from "../Functions/binaryArithmetic";

const BinaryArithmetic = (props) => {
  const [binaryArithmeticState, setbinaryArithmeticState] = useState({
    selectedOperator: "Add",
    answerName: "Sum",
    binaryNumber1: "",
    binaryNumber2: "",
    answer: "",
    negativeDifference: "",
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
          <h3 className="componentName">Arithmetic</h3>
          <span onClick={props.handleClick}>
            <i className="bi bi-x-square"></i>
          </span>
        </div>

        <div className="inputFieldMargin">
          <div>
            <label htmlFor="inputField1">Binary Number</label>
          </div>
          <input
            type="text"
            className="inputFieldWidth inputFieldPadding"
            id="inputfield1"
            onChange={(e) =>
              getInputData1(e, binaryArithmeticState, setbinaryArithmeticState)
            }
          />
        </div>
        <div className="inputFieldMargin">
          <div>
            <label htmlFor="inputField1">Binary Number</label>
          </div>
          <input
            type="text"
            className="inputFieldWidth inputFieldPadding"
            id="inputfield1"
            onChange={(e) =>
              getInputData2(e, binaryArithmeticState, setbinaryArithmeticState)
            }
          />
        </div>

        <div className="radioButtonContainer inputFieldMargin">
          <span className="radioGroup">
            <label className="" htmlFor="inlineRadio1">
              Add
            </label>

            <input
              className="radioButtonColor"
              onChange={() =>
                changeSubmitButton1(
                  binaryArithmeticState,
                  setbinaryArithmeticState,
                )
              }
              type="radio"
              name="inlineRadioOptions"
              id="inlineRadio1"
              value="option1"
            />
          </span>
          <span className="radioGroup">
            <label className="" htmlFor="inlineRadio2">
              Subtract
            </label>

            <input
              className="radioButtonColor"
              onChange={() =>
                changeSubmitButton2(
                  binaryArithmeticState,
                  setbinaryArithmeticState,
                )
              }
              type="radio"
              name="inlineRadioOptions"
              id="inlineRadio2"
              value="option2"
            />
          </span>
          <span className="radioGroup">
            <label className="" htmlFor="inlineRadio3">
              Multiply
            </label>

            <input
              className="radioButtonColor"
              onChange={() =>
                changeSubmitButton3(
                  binaryArithmeticState,
                  setbinaryArithmeticState,
                )
              }
              type="radio"
              name="inlineRadioOptions"
              id="inlineRadio3"
              value="option3"
            />
          </span>
          <span className="radioGroup">
            <label className="" htmlFor="inlineRadio4">
              Divide
            </label>
            <input
              className="radioButtonColor"
              onChange={() =>
                changeSubmitButton4(
                  binaryArithmeticState,
                  setbinaryArithmeticState,
                )
              }
              type="radio"
              name="inlineRadioOptions"
              id="inlineRadio4"
              value="option4"
            />{" "}
          </span>
        </div>

        <div className="inputFieldMargin">
          <div className="">
            <div className="outputAreastyle">
              <div>
                <label htmlFor="conversionOutputArea">
                  {binaryArithmeticState.answerName}
                </label>
              </div>
              <textarea
                className="inputFieldWidth"
                id="conversionOutputArea"
                rows="3"
                value={binaryArithmeticState.answer}
                disabled
              ></textarea>
            </div>
          </div>
        </div>

        <div className="submitButtonComponent">
          <SubmitButton
            inputName={binaryArithmeticState.selectedOperator}
            handleClick={() =>
              calculate(
                binaryArithmeticState,
                setbinaryArithmeticState,
                handleError,
              )
            }
          />
        </div>
      </form>
    </>
  );
};

export default BinaryArithmetic;
