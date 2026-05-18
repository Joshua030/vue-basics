<script setup>
import { ref } from 'vue'

const name = ref('Rachel')
const href = ref('https://vuejs.org/')
const disabled = ref(true)

const attributes = {
  id: 'big_emoji',
  class: 'waving',
}

const coding_years = ref(0)
const getFormattedDate = (date) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return date.toLocaleDateString('en-UK', options)
}

const username = ref('rachelktyjohnson')
const event = ref('dblclick')
const blockLeave = () => {
  alert("You can't leave")
}

const handleIncrement = () => {
  coding_years.value++
}

/* sintax v-bind:[attribute] = "value"  // BInd html attributes*/
</script>

<template>
  <span v-bind="attributes">👋</span>
  <h1>
    Hi, my name is <a v-bind:href="`https://vuejs.org/${username}`" target="_blank">{{ name }}</a>
  </h1>
  <a v-on:click.prevent="blockLeave()" v-bind:href="href" target="_balnk"
    >Click to visit my favourite website! if you can...</a
  >
  <a :href target="_balnk">Click to visit my favourite website! if you can...</a>
  <button :disabled>Click to visit my favourite website if you want</button>
  <h2 v-on:click="coding_years++">{{ coding_years > 0 ? coding_years : "I'm newbie" }}</h2>
  <h2 @click="coding_years++">{{ coding_years > 0 ? coding_years : "I'm newbie" }}</h2>
  <h2 v-on:click="handleIncrement">{{ coding_years > 0 ? coding_years : "I'm newbie" }}</h2>
  <h2 v-on:[event]="handleIncrement">{{ coding_years > 0 ? coding_years : "I'm newbie" }}</h2>
  <h3>Today is {{ getFormattedDate(new Date()) }}</h3>
</template>

<style scoped></style>
