// const calculator = document.getElementById('calculator');


const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const opertor = document.getElementById('operator');
const result = document.getElementById('result');
const btn = document.getElementById('calculate');

btn.addEventListener('click', () => {
    let value1 = parseFloat(num1.value);
    let value2 = parseFloat(num2.value);
    let op = opertor.value;
    let answer;

    if (isNaN(value1) || isNaN(value2)) {
        alert('Please enter valid numbers');
        return;
    }

    switch (op) {
        case '+':
            answer = value1 + value2;
            break;
        case '-':
            answer = value1 - value2;
            break;
        case '*':
            answer = value1 * value2;
            break;
        case '/':
            if (value2 === 0) {
                result.value = 'Cannot divide by zero';
                return;
            }
            answer = value1 / value2;
            break;
        default:
            result.value = 'Invalid operator';
            return;
    }

    result.value = answer;
});