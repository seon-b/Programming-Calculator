function getUserInput(e, stateObject, setStateObject) {
  setStateObject({
    ...stateObject,
    userInput: e.target.value,
  });
}

function selectAChoice1(e, stateObject, setStateObject) {
  if ("Base 2 (Binary)" === e.target.value) {
    setStateObject({ ...stateObject, baseId1: 2 });
  } else if ("Base 8 (Octal)" === e.target.value) {
    setStateObject({ ...stateObject, baseId1: 8 });
  } else if ("Base 10 (Decimal)" === e.target.value) {
    setStateObject({ ...stateObject, baseId1: 10 });
  } else if ("Base 16 (Hexadecimal)" === e.target.value) {
    setStateObject({ ...stateObject, baseId1: 16 });
  } else {
  }
}

function selectAChoice2(e, stateObject, setStateObject) {
  if ("Base 2 (Binary)" === e.target.value) {
    setStateObject({ ...stateObject, baseId2: 2 });
  } else if ("Base 8 (Octal)" === e.target.value) {
    setStateObject({ ...stateObject, baseId2: 8 });
  } else if ("Base 10 (Decimal)" === e.target.value) {
    setStateObject({ ...stateObject, baseId2: 10 });
  } else if ("Base 16 (Hexadecimal)" === e.target.value) {
    setStateObject({ ...stateObject, baseId2: 16 });
  } else {
  }
}

function validateBinaryInputs(stateObject) {
  //regex used to validate inputs limit inputs to 1 bit minimum and 8 bit maximum

  let regex = /(^[0-1]{1,8})$/;

  const isInputValid1 = regex.test(stateObject.userInput);

  if (isInputValid1 === true && stateObject.baseId1 === 2) {
    return true;
  } else {
    return false;
  }
}

function validateOctalInputs(stateObject) {
  let regex = /(^[0-7]{1,8})$/;

  const isInputValid1 = regex.test(stateObject.userInput);

  if (isInputValid1 === true && stateObject.baseId1 === 8) {
    return true;
  } else {
    return false;
  }
}

function validateDecimalInputs(stateObject) {
  let regex = /(^[0-9]{1,8})$/;

  const isInputValid1 = regex.test(stateObject.userInput);

  if (isInputValid1 === true && stateObject.baseId1 === 10) {
    return true;
  } else {
    return false;
  }
}

function validateHexaDecimalInputs(stateObject) {
  let regex = /(^[0-9a-fA-F]{1,8})$/;

  const isInputValid1 = regex.test(stateObject.userInput);

  if (isInputValid1 === true && stateObject.baseId1 === 16) {
    return true;
  } else {
    return false;
  }
}

function convertInputToSelectedBase(
  inputValue,
  currentBase,
  convertToBase,
  stateObject,
  setStateObject,
  handleError,
) {
  let isBaseValid;
  let parsedInput = 0;

  inputValue = stateObject.userInput;
  currentBase = stateObject.baseId1;
  convertToBase = stateObject.baseId2;

  if (!inputValue) {
    handleError("Error, input fields cannot be empty");

    return;
  }

  if (inputValue.length > 8) {
    handleError("Error, numbers cannot be more than 8 digits");

    return;
  }

  function convert(stateObject, setStateObject) {
    if (convertToBase === 2) {
      if (stateObject.userInput.length > 4) {
        //pads 0's to keep binary input 4 to 8 bits.
        setStateObject({
          ...stateObject,
          baseConversionOutput: parsedInput
            .toString(convertToBase)
            .padStart(8, "0"),
        });
      } else {
        setStateObject({
          ...stateObject,
          baseConversionOutput: parsedInput
            .toString(convertToBase)
            .padStart(4, "0"),
        });
      }
    } else if (convertToBase === 16) {
      setStateObject({
        ...stateObject,
        baseConversionOutput: parsedInput.toString(convertToBase).toUpperCase(),
      });
    } else if (convertToBase !== 2 && convertToBase !== 16) {
      setStateObject({
        ...stateObject,
        baseConversionOutput: parsedInput.toString(convertToBase),
      });
    } else {
    }
  }

  parsedInput = parseInt(inputValue, currentBase);

  if (currentBase === 2) {
    isBaseValid = validateBinaryInputs(stateObject);

    if (isBaseValid === true) {
      convert(stateObject, setStateObject);
    } else {
      setStateObject({
        ...stateObject,
        baseConversionOutput: "",
      });
      handleError("Error, invalid binary number");
    }
  } else if (currentBase === 8) {
    isBaseValid = validateOctalInputs(stateObject);

    if (isBaseValid === true) {
      convert(stateObject, setStateObject);
    } else {
      setStateObject({
        ...stateObject,
        baseConversionOutput: "",
      });
      handleError("Error, invalid octal number");
    }
  } else if (currentBase === 10) {
    isBaseValid = validateDecimalInputs(stateObject);

    if (isBaseValid === true) {
      convert(stateObject, setStateObject);
    } else {
      setStateObject({
        ...stateObject,
        baseConversionOutput: "",
      });
      handleError("Error, invalid decimal number");
    }
  } else if (currentBase === 16) {
    isBaseValid = validateHexaDecimalInputs(stateObject);

    if (isBaseValid === true) {
      convert(stateObject, setStateObject);
    } else {
      setStateObject({
        ...stateObject,
        baseConversionOutput: "",
      });
      handleError("Error, invalid hexadecimal number");
    }
  } else {
    setStateObject({
      ...stateObject,
      baseConversionOutput: "",
    });
    handleError("Error, please enter a valid number");
  }
}

export {
  getUserInput,
  selectAChoice1,
  selectAChoice2,
  validateBinaryInputs,
  validateDecimalInputs,
  validateOctalInputs,
  validateHexaDecimalInputs,
  convertInputToSelectedBase,
};
