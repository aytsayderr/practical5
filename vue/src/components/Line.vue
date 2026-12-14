<script setup>
import { ref } from 'vue'

const lox = ref('')
const damn = ref('')
const degenerat = ref('')
const rac = ref('Напомню вид уравнения: ax + b = 0 ')

function line() {
    if (lox.value == '' || degenerat.value == '') {
        damn.value = 'Введи число пж' 
    } else if (Number(lox.value) == 0) {
        if (Number(degenerat.value == 0)){
            damn.value = 'Бесконечное множество решений'
        } else {
            damn.value = 'a не может быть равен 0'
        }
    } else if (isNaN(Number(lox.value)) || isNaN(Number(degenerat.value))) {
        damn.value = 'Введи корректные числа'
    } else {
        damn.value = 'Ответ не забудь записать: ' + Number((-degenerat.value / lox.value).toFixed(2))
        rac.value = 'Напомню вид уравнения: ' + lox.value + 'x + ' + degenerat.value + ' = 0'
    }
}

</script>
<template>
    Ты че на столько тупой что линейное уравнение решить не можешь? 
    <br>
    {{rac}}
    <br>
    <input type='text' placeholder="a" v-model="lox">
    <input type='text' placeholder="b" v-model="degenerat">
    <br>
    <button @click="line">Решить</button>
    <div> {{damn}}</div>
</template>
<style scoped>
</style>