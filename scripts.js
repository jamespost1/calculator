function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}

let num1 = null;
let num2 = null;
let operator = null;

function operate(a, operation, b){
    if(operation==="add"){
        return add(a,b);
    } else if(operation==="subtract"){
        return subtract(a,b);
    } else if(operation==="multiply"){
        return multiply(a,b);
    } else if(operation==="divide"){
        return divide(a,b);
    } else {
        return "ERROR";
    }
}
display = document.querySelector(".display");
addBtn = document.querySelector(".addBtn");
subBtn = document.querySelector(".subBtn");
multBtn = document.querySelector(".multBtn");
divBtn = document.querySelector(".divBtn");
oper = document.querySelector(".oper");

addBtn.addEventListener("click", () => {
    operator = "add";
});
subBtn.addEventListener("click", () => {
    operator = "subtract";
});
multBtn.addEventListener("click", () => {
    operator = "multiply";
});
divBtn.addEventListener("click", () => {
    operator = "divide";
});
oper.addEventListener("click", () => {
    let result=operate(num1, operator, num2);
    display.textContent=result;
});

const numberButtons = document.querySelectorAll('.number');

numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    if(num1===null){
        num1 = button.textContent; // or button.value if using <input>
        display.textContent=num1; // do whatever you want with the number
    } else {
        num2 = button.textContent;
        display.textContent=num2;
    }
  });
});