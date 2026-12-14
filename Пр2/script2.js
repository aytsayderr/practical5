const btn1 = document.getElementById("btn1")
const btn2 = document.getElementById("btn2")
const btn3 = document.getElementById("btn3")
const btn4 = document.getElementById("btn4")
const btn5 = document.getElementById("btn5")
const btn6 = document.getElementById("btn6")
const timer = document.getElementById("timer")

let i = 0
let j = 0
let z = 0
let ip
let jp
let zp
let n = 10
let b = 90
let int1

function nazad1 () {
    i = (i - 100) % 1000;
    document.documentElement.style.setProperty('--positY1', i + 'px');
    ip = i
}

function vpered1 () {
    i = (i - (n-1)*100) % 1000;
    document.documentElement.style.setProperty('--positY1', i + 'px');
    ip = i
}

function nazad2 () {
    j = (j - 100) % 1000;
    document.documentElement.style.setProperty('--positY2', j + 'px');
    jp = j
}

function vpered2 () {
    j = (j - (n-1)*100) % 1000;
    document.documentElement.style.setProperty('--positY2', j + 'px');
    jp = j
}

function nazad3 () {
    z = (z - 100) % 1000;
    document.documentElement.style.setProperty('--positY3', z + 'px');
    zp = z
}

function vpered3 () {
    z = (z - (n-1)*100) % 1000;
    document.documentElement.style.setProperty('--positY3', z + 'px');
    zp = z
}

btn1.addEventListener("click", nazad1)
btn2.addEventListener("click", nazad2)
btn3.addEventListener("click", nazad3)
btn4.addEventListener("click", vpered1)
btn5.addEventListener("click", vpered2)
btn6.addEventListener("click", vpered3)

timer.addEventListener("click", function() {
    document.documentElement.style.setProperty('--displye', "opacity: 0");
    document.documentElement.style.setProperty('--image', "url('assets/bg.jpg')");
    int1 = setInterval(() => {
        b -= 1
        if (b>=60) {
            timer.textContent = "1" + ":" + b % 60
        }else{
            timer.textContent = "0"+ ":" + b % 60
        }
        if (ip == -500 && jp == -800 && zp == -100) {
            clearInterval(int1)
            timer.textContent = "пабеда чмо, твая пробка в анусе разминирована"
        } else if (b <= 0) {
            clearInterval(int1)
            timer.textContent = "ты апаздал бетмен, я праипал твой бетмабиль в покер"
        }
    }, 100);
})