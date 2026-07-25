// Challenge:
// Round the price in the button down to two decimal places.
// Don't know which method to use? Google it!

let totalPrice = "420.69235632455"
let num = Number(totalPrice)
num = num.toFixed(2)
const btn = document.getElementById("purchase-btn")
btn.textContent = `Buy €${ num }`
