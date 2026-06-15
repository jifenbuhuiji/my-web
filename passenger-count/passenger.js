let count = 0
let countEl = document.getElementById("count")
let previousAmount = document.getElementById("previous")

function increaseCount() {
    count++
    countEl.textContent = count
    console.log(count)
}

function save() {
    previousAmount.textContent += count + " - "
    count = 0
}
