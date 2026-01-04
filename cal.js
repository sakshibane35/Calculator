let currentDisplay = "";
const display = document.querySelector("#display");

function updateDisplay() {
    display.value = currentDisplay;
}

function append(val) {
    currentDisplay += val;
    updateDisplay();
}

function clearDisplay() {
    currentDisplay = "";
    updateDisplay();
}

function cut() {
    currentDisplay = currentDisplay.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        currentDisplay = Function("return " + currentDisplay)();
        updateDisplay();
    } catch {
        currentDisplay = "Error";
        updateDisplay();
        setTimeout(clearDisplay, 1000);
    }
}