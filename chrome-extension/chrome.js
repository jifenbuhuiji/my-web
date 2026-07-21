const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const saveBtn = document.getElementById("save-btn")
let myLeads = []

// const tabs = [
//     {url: "https://www.linkedin.com/in/per-harald-borgen/"}
// ]

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

saveBtn.addEventListener("click", function() {
    // console.log(tabs[0].url)
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    // console.log(myLeads)
    render(myLeads)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    console.log(localStorage.getItem("myLeads"))
})

deleteBtn.addEventListener("dblclick", function() {
    myLeads = []
    localStorage.clear()
    render(myLeads)
    // ulEl.innerHTML = ""
    console.log("dbclick")
})

function render(leads) {
    // let str = "<li>" + "<a href='" + inputEl.value + "' target='_blank'>" + inputEl.value + "</a>" + "</li>"
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        let str = `
            <li> <a href="${leads[i]}" target="_blank">
            ${leads[i]}</a>
            </li>
        `
        listItems += str
    }
    ulEl.innerHTML = listItems
}
// 3:55