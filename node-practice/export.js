/*
Requiring files uses require(), a built-in function to include external modules that exist in separate files, while module.exports is a special object used to export values/functions.
*/
const add = (number1, number2) => {
    return number1 + number2;
}

const subtract = (number1, number2) => {
    return number1 - number2;
}

module.exports = {add, subtract}; 