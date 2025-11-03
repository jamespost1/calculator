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

let num1, operator, num2;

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

addBtn = document.querySelector(".addBtn");
subBtn = document.querySelector(".subBtn");
multBtn = document.querySelector(".multBtn");
divBtn = document.querySelector(".divBtn");
oper = document.querySelector(".oper");
number = document.querySelector(".number");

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