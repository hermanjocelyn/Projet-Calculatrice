const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";
let displayExpr = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => handle(btn.textContent));
});

function handle(val) {

  if (val === "AC") {
    expression = "";
    displayExpr = "";
    display.textContent = "0";
    return;
  }

  if (val === "=") {
    calculate();
    return;
  }

  translate(val);
  display.textContent = displayExpr;
}

function translate(val) {
  switch (val) {

    case "+": expression += "+"; displayExpr += "+"; break;
    case "−": expression += "-"; displayExpr += "−"; break;
    case "×": expression += "*"; displayExpr += "×"; break;
    case "÷": expression += "/"; displayExpr += "÷"; break;
    case "%": expression += "/100"; displayExpr += "%"; break;

    case "π":
      expression += Math.PI;
      displayExpr += "π";
      break;

    case "√":
      expression += "Math.sqrt(";
      displayExpr += "√(";
      break;

    case "|x|":
      expression = `Math.abs(${expression})`;
      displayExpr = `|${displayExpr}|`;
      break;

    case "1/x":
      expression = `1/(${expression})`;
      displayExpr = `1/(${displayExpr})`;
      break;

    case "sin":
      expression += "Math.sin(toRad(";
      displayExpr += "sin(";
      break;

    case "cos":
      expression += "Math.cos(toRad(";
      displayExpr += "cos(";
      break;

    case "tan":
      expression += "Math.tan(toRad(";
      displayExpr += "tan(";
      break;

    case "asin":
      expression += "Math.asin(";
      displayExpr += "asin(";
      break;

    case "acos":
      expression += "Math.acos(";
      displayExpr += "acos(";
      break;

    case "atan":
      expression += "Math.atan(";
      displayExpr += "atan(";
      break;

    case "exp":
      expression += "Math.exp(";
      displayExpr += "exp(";
      break;

    case "log":
      expression += "Math.log10(";
      displayExpr += "log(";
      break;

    case "ln":
      expression += "Math.log(";
      displayExpr += "ln(";
      break;

    case "!":
      expression = factorial(expression);
      displayExpr += "!";
      break;

    case "(":
    case ")":
      expression += val;
      displayExpr += val;
      break;

    default:
      expression += val;
      displayExpr += val;
  }
}

function calculate() {
  try {
    const result = eval(expression);
    display.textContent = result;
    expression = result.toString();
    displayExpr = result.toString();
  } catch {
    display.textContent = "Erreur";
    expression = "";
    displayExpr = "";
  }
}

function toRad(x) {
  return x * Math.PI / 180;
}

function factorial(n) {
  n = parseInt(n);
  if (n < 0) return "NaN";
  let r = 1;
  for (let i = 1; i <= n; i++) r *= i;
  return r;
}