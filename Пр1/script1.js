const knopa1 = document.getElementById("knopa1")
const knopa2 = document.getElementById("knopa2")
const knopa3 = document.getElementById("knopa3")
const knopa4 = document.getElementById("knopa4")
const inp_1 = document.getElementById("inp_1")
const inp_2 = document.getElementById("inp_2")
const out = document.getElementById("out")

function molodec(a) {
    let num1 = Number(inp_1.value)
    let num2 = Number(inp_2.value)
    if (a === "+") {
        out.textContent = sum(num1, num2)
    } else if (a === "-") {
        out.textContent = sub(num1, num2)
    } else if (a === "*") {
        out.textContent = mul(num1, num2)
    } else if (a === "/") {
        out.textContent = div(num1, num2)
    }
    
}
function sum(a, b) {
    let c = a + b
    return c
}
function sub(a, b) {
    let c = a - b
    return c            
}
function mul(a, b) {
    let c = a * b
    return c
}
function div(a, b) {
    let c = a / b
    return c
}

knopa1.addEventListener("click", () => molodec("+"))
knopa2.addEventListener("click", () => molodec("-"))
knopa3.addEventListener("click", () => molodec("*"))
knopa4.addEventListener("click", () => molodec("/"))