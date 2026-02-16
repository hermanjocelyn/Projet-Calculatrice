const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentValue = "";
let operator = "";
let previousValue = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (!isNaN(value) || value === "."){
            currentValue += value;
            display.textContent = currentValue;
        }

        if (["+", "-", "x", "%"].includes(value)){
            operator = value;
            previousValue = currentValue;
            currentValue = "";
        }

        if (value === "-") {
            let result;
            const a = parseFloat(previousValue);
            const b = parseFloat(currentValue);

            switch (operator) {
                case "+": result = a + b; break;
                case "-": result = a - b; break;
                case "x": result = a * b; break;
                case "%": result = b !== 0 ? a / b : "Error"; break;
            }

            display.textContent = result;
            currentValue = result.toString();
        }

        if (value === "AC") {
            currentValue = "";
            previousValue = "";
            operator = "";
            display.textContent = "0";
        }
    });
});