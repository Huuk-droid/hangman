const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const input3 = document.getElementById("input3");
const operation = document.getElementById("operation");
const resultButton = document.getElementById("result");
const operation2 = document.getElementById("operation2");

function calculate() {
  const value1 = Number(input1.value);
  const value2 = Number(input2.value);
  const value3 = Number(input3.value);
  const operationValue = operation.value;
  const operation2Value = operation2.value;
  let result;
  let result2;
  if (operationValue === "+") {
    result = value1 + value2;
  } else if (operationValue === "-") {
    result = value1 - value2;
  } else if (operationValue === "*") {
    result = value1 * value2;
  } else if (operationValue === "/") {
    result = value1 / value2;
  }
  if (operation2Value === "+") {
    result2 = result + value3;
  } else if (operation2Value === "-") {
    result2 = result - value3;
  } else if (operation2Value === "*") {
    result2 = result * value3;
  } else if (operation2Value === "/") {
    result2 = result / value3;
  }
  console.log(result2);

  const resultDiv = document.createElement("div");
  resultDiv.innerText = `result: ${result2}`;
  document.body.appendChild(resultDiv);
  console.log(resultDiv);
}

resultButton.addEventListener("click", calculate);
