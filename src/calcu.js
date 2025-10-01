export const calculator = {
  addition(a, b) {
    return a + b;
  },
  subtraction(a, b) {
    return a - b;
  },
  multiplication(a, b) {
    return a * b;
  },
  division(a, b) {
    if (b === 0) return null; // return null if dividing by zero
    return a / b;
  },
};


const add = calculator.addition(10,5)//15
const subtract = calculator.subtraction(10,5);//5
const multiply = calculator.multiplication(10,5);//50
const divide = calculator.division(10,5);//2

console.table([["addition : "+ add],["subtraction : "+subtract],["multiplication : "+multiply],["division : "+ divide]]);
