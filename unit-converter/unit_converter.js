const conBtn = document.getElementById("con-btn")
const input = document.getElementById("num")
const content1 = document.getElementById("content1")
const content2 = document.getElementById("content2")
const content3 = document.getElementById("content3")

conBtn.addEventListener("click", function() {
    let val = input.value
    input.val = ""
    let feet = Number(val) * 3.281
    let meters = Number(val) / 3.281
    let gallon = Number(val) * 0.264
    let litet = Number(val) / 0.264
    let pound = Number(val) * 2.204
    let kilogram = Number(val) / 2.204
    content1.innerHTML = `${val} meters = ${feet.toFixed(3)} feet | ${val} feet = ${meters.toFixed(3)} meters`
    content2.innerHTML = `${val} iters = ${gallon.toFixed(3)} gallons | ${val} gallons = ${litet.toFixed(3)} liters`
    content3.innerHTML = `${val} kilos = ${pound.toFixed(3)} pounds | ${val} pounds = ${kilogram.toFixed(3)} kilos`
})
