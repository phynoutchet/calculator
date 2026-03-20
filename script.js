const display = document.querySelector('.container1');

let firstNumber = "";
let operator = "";
let secondNumber = "";

function add(num1, num2) { return num1 + num2; }
function subtract(num1, num2) { return num1 - num2; }
function multiply(num1, num2) { return num1 * num2; }
function divide(num1, num2) {
    if (num2 === 0) return "Error: Div by 0";
    return num1 / num2;
}

function operate(n1, op, n2) {
    if (op === '+') return add(Number(n1), Number(n2));
    else if (op === '-') return subtract(Number(n1), Number(n2));
    else if (op === 'x') return multiply(Number(n1), Number(n2));
    else return divide(Number(n1), Number(n2));
}

function numberHandler(event) {
    let digit = event.target.textContent;

    if (digit === 'AC') {
        firstNumber = "";
        secondNumber = "";
        operator = "";
        display.textContent = "0";
        return;
    }

    if (['+', '-', 'x', '/'].includes(digit)) {
        if (firstNumber !== "") operator = digit;
        display.textContent = firstNumber + "" + operator
        return;
    }

    if (operator === "") {
        firstNumber += digit;
        display.textContent = firstNumber;
    }  else {
        secondNumber += digit;
        display.textContent = firstNumber + "" + operator + "" + secondNumber;
    }
}

function handleEquals() {
    if (firstNumber === "" || secondNumber === "" || operator === "") return;

    const result = operate(firstNumber, operator, secondNumber);

    display.textContent = result;

    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
}

const btn = document.querySelectorAll('.btn');
btn.forEach(button => {
    button.addEventListener('click', numberHandler);
});

const btn1 = document.querySelector('.btn1');
btn1.addEventListener('click', handleEquals);

