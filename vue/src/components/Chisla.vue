<script setup>
import { ref } from 'vue'

const lox = ref('')
const damn = ref('')
const rac = ref('Твое число (пока его тут нет)')

function chisla() {
    damn.value = ''
    const num = Number(lox.value)

    if (lox.value.trim() == '') {
        damn.value = 'Введи число пж'
    } else if (isNaN(num) || num <= 0 || !Number.isInteger(num)) {
        damn.value = 'Введи корректное целое положительное число'
    } else if (num === 1) {
        damn.value = 'У единицы нет простых множителей'
        rac.value = 'Твое число: 1'
    } else {
        let n = num
        for (let i = 2; i <= n; i++) {
            while (n % i === 0) {
                damn.value = damn.value + i + ' '
                n = n / i
            }
        }
        damn.value = 'Ответ не забудь записать: ' + damn.value
        rac.value = 'Твое число: ' + num
    }
}
</script>

<template>
    Ну тут ладно понимаю, но только с большими числами
    <br>
    {{rac}}
    <br>
    <input type='text' placeholder="a" v-model="lox">
    <br>
    <button @click="chisla">Решить</button>
    <div>{{damn}}</div>
</template>