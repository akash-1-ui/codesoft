const display = document.getElementById("display");
const keys = document.querySelectorAll(".calc-key");

let firstValue = null;
let operator = null;
let waitingForSecondValue = false;
let displayValue = "0";

function updateDisplay() {
  display.textContent = displayValue;
}

function formatResult(value) {
  if (!Number.isFinite(value)) {
    return "Error";
  }

  return Number.parseFloat(value.toFixed(10)).toString();
}

function calculate(firstNumber, secondNumber, selectedOperator) {
  if (selectedOperator === "+") {
    return firstNumber + secondNumber;
  }

  if (selectedOperator === "-") {
    return firstNumber - secondNumber;
  }

  if (selectedOperator === "*") {
    return firstNumber * secondNumber;
  }

  if (selectedOperator === "/") {
    if (secondNumber === 0) {
      return NaN;
    }
    return firstNumber / secondNumber;
  }

  return secondNumber;
}

function inputNumber(number) {
  if (displayValue === "Error" || waitingForSecondValue) {
    displayValue = number;
    waitingForSecondValue = false;
  } else if (displayValue === "0") {
    displayValue = number;
  } else {
    displayValue += number;
  }
}

function inputDecimal() {
  if (waitingForSecondValue || displayValue === "Error") {
    displayValue = "0.";
    waitingForSecondValue = false;
    return;
  }

  if (!displayValue.includes(".")) {
    displayValue += ".";
  }
}

function handleOperator(nextOperator) {
  if (displayValue === "Error") {
    resetCalculator();
  }

  const inputValue = Number(displayValue);

  if (operator && waitingForSecondValue) {
    operator = nextOperator;
    return;
  }

  if (firstValue === null) {
    firstValue = inputValue;
  } else if (operator) {
    const result = calculate(firstValue, inputValue, operator);
    displayValue = formatResult(result);
    if (displayValue === "Error") {
      firstValue = null;
      operator = null;
      waitingForSecondValue = false;
      return;
    }
    firstValue = Number(displayValue);
  }

  operator = nextOperator;
  waitingForSecondValue = true;
}

function resetCalculator() {
  firstValue = null;
  operator = null;
  waitingForSecondValue = false;
  displayValue = "0";
}

function deleteLastDigit() {
  if (waitingForSecondValue || displayValue === "Error" || displayValue.length === 1) {
    displayValue = "0";
    return;
  }

  displayValue = displayValue.slice(0, -1);
}

for (const key of keys) {
  key.addEventListener("click", () => {
    const action = key.dataset.action;
    const value = key.dataset.value;

    if (action === "number") {
      inputNumber(value);
    } else if (action === "decimal") {
      inputDecimal();
    } else if (action === "operator") {
      handleOperator(value);
    } else if (action === "equals") {
      if (operator !== null && !waitingForSecondValue) {
        const result = calculate(firstValue, Number(displayValue), operator);
        displayValue = formatResult(result);
        firstValue = null;
        operator = null;
      }
    } else if (action === "clear") {
      resetCalculator();
    } else if (action === "delete") {
      deleteLastDigit();
    }

    updateDisplay();
  });
}

updateDisplay();
