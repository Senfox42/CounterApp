// Counter App

// innerText doesn't acknowledge human eye invisible content ( spaces )
// innerText acknowledges the css styles, but might be laggy
// Hence we use textContent instead

let count = 0
let countElement = document.getElementById("count")


function increment() {
    count += 1
    countElement.textContent = count
}

function decrement() {
    if (count > 0) {
        count -= 1
        countElement.textContent = count
    }
}

function save(){
    let counterSave = count + " - "
    document.getElementById("saveEl").textContent += counterSave
    count = 0
    countElement.innerText = count
}

function reset() {
    count = 0
    countElement.innerText = count
    document.getElementById("saveEl").textContent = "Logs:"
}

