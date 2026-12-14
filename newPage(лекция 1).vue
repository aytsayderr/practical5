<script setup>
import { ref } from 'vue'
import { reactive } from 'vue'

const lox = ref('Хелоу мир манера крутит мир')
lox.value = 'Хелоу мир манера крутит мир'

const dolboeb = reactive({
    a: 'В дoбл капе мои заны а другой держу свой мир',
    b: 4
})

function bebebe() {
    dolboeb.a = 'В дaбл капе мои заны а другой держу свой мир'
}
</script>
<template>
    <div v-if="lox>5">{{lox}}</div>
    <div>{{dolboeb.a}}</div>
    в скрипт у нас это джс
    в темплате хтмл
    в стуле цсс
    к рефу надо уважительно с валуе
    v-if если тру то выводит элемент если фалзе то скрывает его и работает на все содержимое дива
    есть еще v-else и v-else-if работают как в ваниле 
    <button @click="bebebe">Я хз</button>
    <button @click="dolboeb.b += 10">Я хз</button>
</template>
<style scoped>
</style>