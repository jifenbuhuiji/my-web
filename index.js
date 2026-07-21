// // Use .innerHTML to render a Buy! button inside the div container

// const div = document.getElementById("container")

// div.innerHTML = "<button onclick='buy()'>Buy?</button>"

// function buy() {
//     div.innerHTML += "<p>Thank you for buying</p>"
// }

// const recipient = "James"
// const sender = "Cheers Per"

// const email = `Hey ${recipient} ! 
// How is it going? ${sender}`

// console.log(email)

// const welcomeEl = document.getElementById("welcome-el")

// function greetUser(welcome, name, emoji) {
//     welcomeEl.textContent = `${welcome}, ${name}, this is a very nice day${emoji}`
// }

// greetUser("Hello", "Jams", "🎉")

function getFirst(arr) {
    return arr[0]
}

let arr = [0, 1, 1]

console.log(getFirst(arr))
