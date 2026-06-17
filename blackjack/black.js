let hasBlackJack = false
let isAlive = false
let sum = 0
let array = []
let message = ""

let messageEl = document.getElementById("message-el")
// let sumEl = document.getElementById("sum-el")
let sumEl = document.querySelector("#sum-el")
let cardEl = document.getElementById("card-el")
let playerEl = document.getElementById("player-el")

let player = {
    name : "Per",
    credit : 158
}

playerEl.textContent = player.name + ": $" + player.credit

function getRandomCard() {
    let num = Math.floor(Math.random() * 13 + 1)
    if (num >= 2 && num <= 10) {
        return num
    } else if (num > 10) {
        return 10
    } else {
        return 11
    }
}

function startGame() {
    let firtCard = getRandomCard()
    let secondCard = getRandomCard()
    array.push(firtCard)
    array.push(secondCard)
    sum += firtCard + secondCard
    isAlive = true
    renderGame()
}

function renderGame() { 
    sumEl.textContent = "Sum:" + sum
    cardEl.textContent = "Card: "
    for (let i = 0; i < array.length; i++) {
        cardEl.textContent += array[i] + ' '
    }
    if (sum <= 20) {
    message = "Do you want to draw a new card"
    // console.log("Do you want to draw a new card")
    } else if (sum == 21) {
        message = "wohoo! you've got Blackjack"
        // console.log("wohoo! you've got Blackjack")
        hasBlackJack = true
    } else {
        message = "You're out of the game"
        console.log("You're out of the game")
        isAlive = false
    }
    messageEl.textContent = message
}

function newCard() {
    if (isAlive && !hasBlackJack) {
        let thirdCard = getRandomCard()
        sum += thirdCard
        array.push(thirdCard)
        renderGame()
    } else {

    }
}

console.log(message)

if (hasBlackJack) {
    console.log(hasBlackJack)
} else if (!isAlive) {
    console.log(isAlive)
}