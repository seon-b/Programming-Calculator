const getUserInput = (e, stateObject, setStateObject) => {
  setStateObject({
    ...stateObject,
    binaryNumber: e.target.value,
  });

  if (stateObject.binaryNumber === 0) {
    setStateObject({
      ...stateObject,
      setComplement1: "00000000",
      setComplement2: "00000000",
    });
  }
};

const validateBinaryInputs = (stateObject) => {
  let regex = /(^[0-1]{1,8})$/;

  const isInputValid1 = regex.test(stateObject.binaryNumber);

  if (isInputValid1 === true) {
    return true;
  } else {
    return false;
  }
};

const calculateComplements = (stateObject, setStateObject, handleError) => {
  let binaryNumberArray = [];
  let binaryNumberInverse = "";

  if (!stateObject.binaryNumber) {
    handleError("Error, input fields cannot be empty");

    return;
  }

  if (stateObject.binaryNumber.length > 8) {
    handleError("Error, numbers cannot be more than 8 digits");

    return;
  }

  let isBinaryNumValid = validateBinaryInputs(stateObject);

  if (isBinaryNumValid === true) {
    //formats the binary output to displat an 8-bit value
    let formatBinaryNumber;
    formatBinaryNumber = stateObject.binaryNumber.padStart(8, "0");

    for (let i = 0; i < formatBinaryNumber.length; i++) {
      if (formatBinaryNumber[i] === "0") {
        binaryNumberArray.push("1");
      } else if (formatBinaryNumber[i] === "1") {
        binaryNumberArray.push("0");
      } else {
      }
    }
  } else {
    setStateObject({
      ...stateObject,
      setComplement1: "",
      setComplement2: "",
    });

    handleError("Error, invalid binary number");
  }

  if (stateObject.binaryNumber.length === 0) {
  } else {
    binaryNumberInverse = binaryNumberArray.join("");
    let binaryNumberInverseSum =
      parseInt(binaryNumberInverse, 2) + parseInt("1", 2);

    setStateObject({
      ...stateObject,
      complement1: binaryNumberInverse,
      complement2: binaryNumberInverseSum.toString(2),
    });
  }
};

export { getUserInput, validateBinaryInputs, calculateComplements };
