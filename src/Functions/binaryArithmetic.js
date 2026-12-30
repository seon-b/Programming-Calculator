const changeSubmitButton1 = (stateObject, setStateObject) => {
  setStateObject({
    ...stateObject,
    selectedOperator: "Add",
    answerName: "Sum",
  });
};

const changeSubmitButton2 = (stateObject, setStateObject) => {
  setStateObject({
    ...stateObject,
    selectedOperator: "Subtract",
    answerName: "Difference",
  });
};

const changeSubmitButton3 = (stateObject, setStateObject) => {
  setStateObject({
    ...stateObject,
    selectedOperator: "Multiply",
    answerName: "Product",
  });
};

const changeSubmitButton4 = (stateObject, setStateObject) => {
  setStateObject({
    ...stateObject,
    selectedOperator: "Divide",
    answerName: "Quotient",
  });
};

const getInputData1 = (e, stateObject, setStateObject) => {
  setStateObject({
    ...stateObject,
    binaryNumber1: e.target.value,
  });
};

const getInputData2 = (e, stateObject, setStateObject) => {
  setStateObject({
    ...stateObject,
    binaryNumber2: e.target.value,
  });
};

const validateBinaryInputs = (stateObject) => {
  let regex = /(^[0-1]{1,8})$/;

  const isInputValid1 = regex.test(stateObject.binaryNumber1);
  const isInputValid2 = regex.test(stateObject.binaryNumber2);

  if (isInputValid1 === true && isInputValid2 === true) {
    return true;
  } else {
    return false;
  }
};

const addBinaryNumber = (stateObject, setStateObject) => {
  let num1 = parseInt(stateObject.binaryNumber1, 2);
  let num2 = parseInt(stateObject.binaryNumber2, 2);
  let sumStr = "";

  let sum = num1 + num2;
  sumStr = sum.toString(2);

  if (sumStr.length > 4) {
    setStateObject({
      ...stateObject,
      answer: sumStr.padStart(8, "0"),
    });
  } else {
    setStateObject({
      ...stateObject,
      answer: sumStr.padStart(4, "0"),
    });
  }
};

const subtractBinaryNumber = (stateObject, setStateObject) => {
  let num1 = parseInt(stateObject.binaryNumber1, 2);
  let num2 = parseInt(stateObject.binaryNumber2, 2);
  let differenceStr = "";

  let difference = num1 - num2;

  if (difference < 0) {
    //represents a negative difference in 2's complement
    difference = difference * -1;

    differenceStr = difference.toString(2).padStart(8, "0");
    calculateComplements();

    setStateObject({
      ...stateObject,
      negativeDifference: differenceStr,
    });
  } else {
    differenceStr = difference.toString(2);

    if (differenceStr.length > 4) {
      setStateObject({
        ...stateObject,
        answer: differenceStr.padStart(8, "0"),
      });
    } else {
      setStateObject({
        ...stateObject,
        answer: differenceStr.padStart(4, "0"),
      });
    }
  }
};

const multiplyBinaryNumber = (stateObject, setStateObject) => {
  let num1 = parseInt(stateObject.binaryNumber1, 2);
  let num2 = parseInt(stateObject.binaryNumber2, 2);
  let productStr = "";

  let product = num1 * num2;
  productStr = product.toString(2);

  if (productStr.length > 4) {
    setStateObject({
      ...stateObject,
      answer: productStr.padStart(8, "0"),
    });
  } else {
    setStateObject({
      ...stateObject,
      answer: productStr.padStart(4, "0"),
    });
  }
};

const divideBinaryNumber = (stateObject, setStateObject) => {
  let num1 = parseInt(stateObject.binaryNumber1, 2);
  let num2 = parseInt(stateObject.binaryNumber2, 2);
  let quotientStr = "";

  let quotient = num1 / num2;
  quotientStr = Math.floor(quotient).toString(2);

  if (quotientStr.length > 4) {
    setStateObject({
      ...stateObject,
      answer: quotientStr.padStart(8, "0"),
    });
  } else {
    setStateObject({
      ...stateObject,
      answer: quotientStr.padStart(4, "0"),
    });
  }
};

//This function executes the selected operation
const calculate = (stateObject, setStateObject, handleError) => {
  let areInputsValid = false;
  areInputsValid = validateBinaryInputs(stateObject);

  if (!stateObject.binaryNumber1 || !stateObject.binaryNumber2) {
    handleError("Error, input fields cannot be empty");

    return;
  }

  if (
    stateObject.binaryNumber1.length > 8 ||
    stateObject.binaryNumber2.length > 8
  ) {
    handleError("Error, numbers cannot be more than 8 digits");

    return;
  }

  if (areInputsValid === true) {
    if (stateObject.selectedOperator === "Add") {
      addBinaryNumber(stateObject, setStateObject);
    } else if (stateObject.selectedOperator === "Subtract") {
      subtractBinaryNumber(stateObject, setStateObject);
    } else if (stateObject.selectedOperator === "Multiply") {
      multiplyBinaryNumber(stateObject, setStateObject);
    } else if (stateObject.selectedOperator === "Divide") {
      divideBinaryNumber(stateObject, setStateObject);
    } else {
    }
  } else {
    setStateObject({ ...stateObject, answer: "" });
    handleError("Error, invalid binary number");
  }
};

const calculateComplements = (stateObject, setStateObject) => {
  let binaryNumberArray = [];
  let binaryNumberInverse = "";

  for (let i = 0; i < stateObject.negativeDifference.length; i++) {
    if (stateObject.negativeDifference[i] === "0") {
      binaryNumberArray.push("1");
    } else if (stateObject.negativeDifference[i] === "1") {
      binaryNumberArray.push("0");
    } else {
    }
  }

  binaryNumberInverse = binaryNumberArray.join("");
  let binaryNumberInverseSum =
    parseInt(binaryNumberInverse, 2) + parseInt("1", 2);

  let signedNumberOutput = binaryNumberInverseSum.toString(2);

  setStateObject({
    ...stateObject,
    answer: `Answer Negative: ${signedNumberOutput}`,
  });
};

export {
  calculate,
  changeSubmitButton1,
  changeSubmitButton2,
  changeSubmitButton3,
  changeSubmitButton4,
  getInputData1,
  getInputData2,
};
