<script setup>
import { ref } from 'vue'

const lox = ref('2')
const degenerat = ref('10')
const x = ref('')
const damn = ref('')
const rac = ref('Из какой системы счисления')
const labelTo = ref('В какую систему счисления перевести число')

function sistema() {
    let flag = true
    if (lox.value == '' || degenerat.value == '' || x.value == '') {
        damn.value = 'Введи число пж'
        flag = false
    } else if (lox.value == degenerat.value) {
        damn.value = 'Введи разные системы счисления'
        flag = false
    }
    for (const digit of x.value) {
        if (isNaN(digit) || Number(digit) >= Number(lox.value)) {
            flag = false
            damn.value = 'Введи корректное число, где каждая цифра меньше ' + lox.value
        }
    }

    if (flag) {
        const result = parseInt(x.value, Number(lox.value)).toString(Number(degenerat.value))
        damn.value = 'Ответ не забудь записать: ' + result
    } 
}
</script>

<template>
    Тут тоже понимаю, дичь полная
    <br>
    {{rac}}
    <select v-model="lox">
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
    </select>
    {{labelTo}}
    <select v-model="degenerat">
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
    </select>
    <br>
    <input type='text' placeholder="А теперь что переводишь" v-model="x">
    <br>
    <button @click="sistema">Решить</button>
    <div>{{damn}}</div>
</template>

<style scoped>
</style>