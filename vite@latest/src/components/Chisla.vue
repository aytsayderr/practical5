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
    } else if (isNaN(num) || num <= 0) {
        damn.value = 'Введи корректное положительное число'
    } else {
        for (let i = 1; i <= num; i++) {
            if (num % i == 0) {
                damn.value = damn.value + i + ' '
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