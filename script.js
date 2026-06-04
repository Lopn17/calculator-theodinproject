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

let state = '';
let stored_state = '';
let current_operation = '';
let justCalculated = false;

if (state == '') {
    screen.innerHTML = '0';
}

// Number button
numBtn.forEach(button => {
    button.addEventListener('click', ()=>{
        const value = button.getAttribute('data-number');
        if (state == '' && value == '0' || state == '0' && value == '0') return;
        if (justCalculated) {
            state = '';
            stored_state = '';
            current_operation = '';
            justCalculated = false;
        }
        state += value;
        screen.innerHTML = state;
    });
});

function subScreenShow(stord_state, op){
    subScreen.innerHTML = `${stord_state} ${op}`;
}

// Clear button
clearBtn.addEventListener('click', ()=>{
    state = '';
    stored_state = '';
    screen.innerHTML = '0';
})

// Backspace button
backBtn.addEventListener('click', ()=>{
    if (state.length == 1) {
        state = state.slice(0,-1);
        screen.innerHTML = '0';
    } else if (state.length == 0) {
        return;
    } else {
        state = state.slice(0,-1);
        screen.innerHTML = state;
    }
    subScreen.innerHTML = '0';
});


// add button
addBtn.addEventListener('click', ()=>{
    current_operation = '+';

    if (justCalculated) {
        justCalculated = false;
    }

    if (stored_state == '') {
        stored_state = state;
    } else {
        if (state == '') {
            state = '0';
        }
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state + fl_state);
    }
    // console.log(state);
    subScreenShow(stored_state, current_operation);
    state = '';
    screen.innerHTML = '0';
    // console.log(stored_state);
    // console.log(current_operation);
});

// subtract button
subBtn.addEventListener('click', ()=>{
    current_operation = '-';

    if (justCalculated) {
        justCalculated = false;
    }

    if (stored_state == '') {
        stored_state = state;
    } else {
        if (state == '') {
            state ='0';
        }
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state - fl_state);
    }
    console.log(state);
    state = '';
    subScreenShow(stored_state, current_operation);
    screen.innerHTML = '0';
    // console.log(stored_state);
    // console.log(current_operation);
});

// mult button
multBtn.addEventListener('click', ()=>{
    current_operation = 'x';

    if (justCalculated) {
        justCalculated = false;
    }
    if (stored_state == '') {
        stored_state = state;
    } else {
        if (state == '') {
            state ='0';
        }
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state * fl_state);
    }
    console.log(state);
    state = '';
    subScreenShow(stored_state, current_operation);
    screen.innerHTML = '0';
    // console.log(stored_state);
    // console.log(current_operation);
});

// div button
divBtn.addEventListener('click', ()=>{
    current_operation = '/';

    if (justCalculated) {
        justCalculated = false;
    }
    if (stored_state == '') {
        stored_state = state;
    } else {
        if (state == '') {
            state ='0';
        }
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state / fl_state);
    }
    console.log(state);
    state = '';
    subScreenShow(stored_state, current_operation);
    screen.innerHTML = '0';
    // console.log(stored_state);
    // console.log(current_operation);
});

// comma button
comma.addEventListener('click', ()=>{
    state += '.';
    screen.innerHTML = state;
});

// Equal btn:
equalBtn.addEventListener('click',()=>{
    if (current_operation == '+') {
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state + fl_state);
    } else if (current_operation == '-') {
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state - fl_state);
    } else if (current_operation == 'x') {
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state * fl_state);
    } else if (current_operation == '/') {
        let fl_stored_state = parseFloat(stored_state);
        let fl_state = parseFloat(state);
        stored_state = String(fl_stored_state / fl_state);
    } 
    screen.innerHTML = stored_state;
    state = '0';
    subScreenShow(stored_state, current_operation);
    current_operation = '=';
    justCalculated = true;
    // console.log(stored_state);
    // console.log(state);
    // console.log(current_operation);
});

