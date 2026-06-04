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
const opBtn = document.querySelectorAll('#op-btn');

// // let vars = 'idontknow';
// let result = vars.replaceAll('o', '0'); | vars.replaceAll('o', '0').replaceAll('i', '1');
// console.log(result); 
// // Output: 'id0ntkn0w'

let previousValue = '';
let currentInput = '';
let justCalculated = false;

function updateScreen(scrVal) {
    screen.innerHTML = scrVal || '0';
}

function updateSubScreen(scrVal) {
    subScreen.innerHTML = scrVal || '0';
}

function calculate(value) {
    previousValue = value;
    updateSubScreen(previousValue);
    let valueDivisionMult = value.replaceAll('÷', '/').replaceAll('x', '*');
    let gonnaBeUsedForCalculationVal = Function(`return ${valueDivisionMult}`)();
    currentInput = String(gonnaBeUsedForCalculationVal);
    updateScreen(currentInput);
}

// NUMBER INPUT
numBtn.forEach(button => {
    button.addEventListener('click', () => {

        const value = button.getAttribute('data-number');

        // prevent leading zero
        if (currentInput === '0') currentInput = '';

        currentInput += value;
        updateScreen(currentInput);
    });
});

// COMMA BUTTON
comma.addEventListener('click',()=>{
    currentInput += '.';
    updateScreen(currentInput);
});

// BACKSPACE
backBtn.addEventListener('click', () => {
    currentInput = currentInput.slice(0, -1);
    updateScreen(currentInput);
});

// CLEAR
clearBtn.addEventListener('click', () => {
    currentInput = '';
    updateScreen(currentInput);
    previousValue = '';
    updateSubScreen(previousValue);
});

// Operation INPUT
opBtn.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-number');

        // prevent leading zero
        if (currentInput === '') currentInput = '0';

        currentInput += value;
        updateScreen(currentInput);
    });
});

// EQUAL
equalBtn.addEventListener('click', () => {
    calculate(currentInput);
});