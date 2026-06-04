const screen = document.getElementById('screen');
const numBtn = document.querySelectorAll('#num-btn');
const clearBtn = document.getElementById('clear');
const backBtn = document.getElementById('backspace');
const divBtn = document.getElementById('division');
const multBtn = document.getElementById('multiplication');
const subBtn = document.getElementById('subtraction');
const addBtn = document.getElementById('addition');
const equalBtn = document.getElementById('equal');
const comma = document.getElementById('comma');
const subScreen = document.getElementById('sub-screen');

let currentInput = '';
let previousValue = '';
let operator = '';
let result = '';
let justCalculated = false;

screen.innerHTML = '0';

function updateScreen(value) {
    screen.innerHTML = value || '0';
}

function updateSubScreen() {
    if (!operator) {
        subScreen.innerHTML = '';
    } else if (!justCalculated) {
        subScreen.innerHTML = `${previousValue} ${operator} ${currentInput}`;
    } else {
        subScreen.innerHTML = `${result}`;
    }
}

function calculate(a, b, op) {
    a = parseFloat(a);
    b = parseFloat(b);

    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === 'x') return a * b;
    if (op === '/') return b === 0 ? 'Error' : a / b;
}

// NUMBER INPUT
numBtn.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-number');

        // after result = start fresh
        if (justCalculated) {
            currentInput = '';
            previousValue = '';
            operator = '';
            result = '';
            justCalculated = false;
        }

        // prevent leading zero
        if (currentInput === '0') currentInput = '';

        currentInput += value;
        updateScreen(currentInput);
        updateSubScreen();
    });
});

// CLEAR
clearBtn.addEventListener('click', () => {
    currentInput = '';
    previousValue = '';
    operator = '';
    result = '';
    justCalculated = false;

    updateScreen('0');
    subScreen.innerHTML = '';
});

// BACKSPACE
backBtn.addEventListener('click', () => {
    currentInput = currentInput.slice(0, -1);
    updateScreen(currentInput);
});

// COMMA
comma.addEventListener('click', () => {
    if (!currentInput.includes('.')) {
        currentInput = currentInput === '' ? '0.' : currentInput + '.';
        updateScreen(currentInput);
    }
});

// OPERATOR HANDLER
function handleOperator(op) {

    if (currentInput === '' && previousValue === '') return;

    if (previousValue && currentInput) {
        previousValue = String(calculate(previousValue, currentInput, operator));
    } else if (currentInput) {
        previousValue = currentInput;
    }

    operator = op;
    currentInput = '';
    justCalculated = false;

    updateSubScreen();
    updateScreen('0');
}

// OPERATORS
addBtn.addEventListener('click', () => handleOperator('+'));
subBtn.addEventListener('click', () => handleOperator('-'));
multBtn.addEventListener('click', () => handleOperator('x'));
divBtn.addEventListener('click', () => handleOperator('/'));

// EQUAL
equalBtn.addEventListener('click', () => {

    if (!operator || currentInput === '') return;

    result = calculate(previousValue, currentInput, operator);

    updateScreen(result);
    updateSubScreen();

    currentInput = '';
    previousValue = String(result);
    operator = '';
    justCalculated = true;
});