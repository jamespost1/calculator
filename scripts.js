// --------------------
// Math Operation Functions
// --------------------
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return "ERROR";
    return a / b;
}

// --------------------
// Core Variables
// --------------------
let num1 = "";
let num2 = "";
let operator = null;
let justCalculated = false;

// --------------------
// Core Logic
// --------------------
function operate(a, operation, b) {
    a = parseFloat(a);
    b = parseFloat(b);

    switch (operation) {
        case "add":
            return add(a, b);
        case "subtract":
            return subtract(a, b);
        case "multiply":
            return multiply(a, b);
        case "divide":
            return divide(a, b);
        default:
            return "ERROR";
    }
}

// --------------------
// DOM Elements
// --------------------
const display = document.querySelector(".display");
const addBtn = document.querySelector(".addBtn");
const subBtn = document.querySelector(".subBtn");
const multBtn = document.querySelector(".multBtn");
const divBtn = document.querySelector(".divBtn");
const oper = document.querySelector(".oper");
const clearBtn = document.querySelector(".clear");
const numberButtons = document.querySelectorAll(".number");

// --------------------
// Event Listeners
// --------------------

// Number buttons
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (justCalculated && operator === null) {
            num1 = "";
            display.textContent = "";
            justCalculated = false;
        }

        if (operator === null) {
            num1 += button.textContent;
            display.textContent = num1;
        } else {
            num2 += button.textContent;
            display.textContent = num2;
        }
    });
});

// Operator buttons
[addBtn, subBtn, multBtn, divBtn].forEach(btn => {
    btn.addEventListener("click", () => {

        if (num1 !== "" && num2 !== "" && operator) {
            const result = operate(num1, operator, num2);
            display.textContent = result;
            num1 = result;
            num2 = "";
        }

        if (btn.classList.contains("addBtn")) {
            operator = "add";
            display.textContent = num1 + " +";
        }
        else if (btn.classList.contains("subBtn")) {
            operator = "subtract";
            display.textContent = num1 + " +";
        }
        else if (btn.classList.contains("multBtn")) {
            operator = "multiply";
            display.textContent = num1 + " +";
        }
        else {
            operator = "divide";
            display.textContent = num1 + " +";
        }

        justCalculated = false;
    });
});

// Equals button
oper.addEventListener("click", () => {
    if (num1 !== "" && num2 !== "" && operator) {
        const result = operate(num1, operator, num2);
        display.textContent = result;
        num1 = result;
        num2 = "";
    }
});

// Clear button
clearBtn.addEventListener("click", () => {
    num1 = "";
    num2 = "";
    operator = null;
    display.textContent = "";
});
