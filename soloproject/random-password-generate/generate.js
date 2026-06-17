let map = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
let count = 0

let passwordEl1 = document.getElementById("password-el1")
let passwordEl2 = document.getElementById("password-el2")

function generetePassword() {
    let str = ""
    for (let i = 0; i < 15; i++) {
        let index = Math.floor(Math.random() * map.length)
        str += map[index]
    }
    if (count % 2 === 0) {
        passwordEl1.textContent = str
    } else {
        passwordEl2.textContent = str
    }
    count++
}
