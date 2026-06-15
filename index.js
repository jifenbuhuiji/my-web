let num1 = 8
let num2 = 2
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2

// Create four functions: add(), subtract(), divide(), multiply()
// Call the correct function when the user clicks on one of the buttons
// Perform the given calculation using num1 and num2
// Render the result of the calculation in the paragraph with id="sum-el"

// E.g. if the user clicks on the "Plus" button, you should render
// "Sum: 10" (since 8 + 2 = 10) inside the paragraph with id="sum-el"

let sumEl = document.getElementById("sum-el")

let str = sumEl.textContent

function add() {
    let ans = num1 + num2
    sumEl.textContent = str + ans
}

function subtract() {
    let ans = num1 - num2
    sumEl.textContent = str + ans
}

function divide() {
    let ans = num1 / num2
    sumEl.textContent = str + ans
}

function multiply() {
    let ans = num1 * num2
    sumEl.textContent = str + ans
}
