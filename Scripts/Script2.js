let expression = "";
let isDegree = true; // DEG par défaut

const display = document.getElementById("display");

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;
    handleInput(value);
  });
});

function handleInput(value) {

  if (value === "AC") {
    expression = "";
    display.textContent = "0";
    return;
  }

  if (value === "=") {
    calculate();
    return;
  }

  if (value === "DEG") {
    isDegree = true;
    return;
  }

  if (value === "RAD") {
    isDegree = false;
    return;
  }

  appendValue(value);
}


function appendValue(value) {

  switch (value) {

    case "×": expression += "*"; break;
    case "÷": expression += "/"; break;
    case "mod": expression += "%"; break;

    case "π": expression += Math.PI; break;

    case "sin": expression += "sin("; break;
    case "cos": expression += "cos("; break;
    case "tan": expression += "tan("; break;

    case "asin": expression += "asin("; break;
    case "acos": expression += "acos("; break;

    case "√": expression += "sqrt("; break;
    case "log": expression += "log10("; break;
    case "ln": expression += "ln("; break;
    case "exp": expression += "exp("; break;

    case "n!": expression += "fact("; break;

    case "|x|": expression += "abs("; break;
    case "1/x": expression += "inv("; break;

    default:
      expression += value;
  }

  display.textContent = expression;
}

function calculate() {
  try {
    let result = evaluate(expression);
    display.textContent = result;
    expression = result.toString();
  } catch {
    display.textContent = "Erreur";
    expression = "";
  }
}

function evaluate(expr) {

  expr = expr
    .replace(/sin\(/g, "Math.sin(")
    .replace(/cos\(/g, "Math.cos(")
    .replace(/tan\(/g, "Math.tan(")
    .replace(/asin\(/g, "Math.asin(")
    .replace(/acos\(/g, "Math.acos(")
    .replace(/sqrt\(/g, "Math.sqrt(")
    .replace(/abs\(/g, "Math.abs(")
    .replace(/exp\(/g, "Math.exp(")
    .replace(/log10\(/g, "Math.log10(")
    .replace(/ln\(/g, "Math.log(");

  expr = expr.replace(/inv\(([^)]+)\)/g, "(1/($1))");
  expr = expr.replace(/fact\(([^)]+)\)/g, "factorial($1)");

  if (isDegree) {
    expr = expr
      .replace(/Math.sin\(([^)]+)\)/g, "Math.sin(toRad($1))")
      .replace(/Math.cos\(([^)]+)\)/g, "Math.cos(toRad($1))")
      .replace(/Math.tan\(([^)]+)\)/g, "Math.tan(toRad($1))");
  }

  return eval(expr);
}

function toRad(x) {
  return x * Math.PI / 180;
}

function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
