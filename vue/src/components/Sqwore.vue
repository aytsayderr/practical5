<script setup>
import { ref } from 'vue'

const a = ref('')
const b = ref('')
const c = ref('')
const damn = ref('')
const rac = ref('Напомню вид уравнения: ax^2 + bx + c = 0 ')
const x1 = ref('')
const x2 = ref('')
const D = ref('')

function sqwore() {
    if (a.value == '' || b.value == '' || c.value == '') {
        damn.value = 'Введи число пж'
    } else if (isNaN(Number(a.value)) || isNaN(Number(b.value)) || isNaN(Number(c.value))) {
        damn.value = 'Введи корректные числа'
    } else if (Number(a.value) == 0) {
        rac.value = 'Напомню вид уравнения: ' + b.value + 'x + ' + c.value + ' = 0'
        if (Number(b.value) == 0) {
            if (Number(c.value) == 0) {
                damn.value = 'Бесконечное множество решений'
            } else {
                damn.value = 'a и b не могут быть равны 0'
            }
        } else {
            const x = Number((-c.value / b.value).toFixed(2))
            damn.value = 'При a = 0 это линейное уравнение, корень: ' + x
        }
    } else {
        D.value = b.value**2 - 4 * a.value * c.value
        rac.value = 'Напомню вид уравнения: ' + a.value + 'x^2 + ' + b.value + 'x + ' + c.value + ' = 0'
        if (D.value < 0) {
            D.value = -D.value
            const re = Number((-b.value / (2 * a.value)).toFixed(2))
            const im = Number((D.value ** 0.5 / (2 * a.value)).toFixed(2))
            x1.value = re + ' + ' + im + 'i'
            x2.value = re + ' - ' + im + 'i'
            damn.value = 'Ответ не забудь записать: первый корень: ' + x1.value + ', второй корень: ' + x2.value
        } else {
            x1.value = Number(((-b.value + D.value ** 0.5) / (2 * a.value)).toFixed(2))
            x2.value = Number(((-b.value - D.value ** 0.5) / (2 * a.value)).toFixed(2))
            damn.value = 'Ответ не забудь записать: первый корень: ' + x1.value + ', второй корень: ' + x2.value
        }
    }
}
</script>

<template>
    Я очень разочарованна, Виетту не учил ведь?
    <br>
    {{rac}}
    <br>
    <input type='text' placeholder="Введи a" v-model="a">
    <input type='text' placeholder="Введи b" v-model="b">
    <input type='text' placeholder="Введи c" v-model="c">
    <br>
    <button @click="sqwore">Решить</button>
    <div>{{damn}}</div>
</template>