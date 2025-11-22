<template>
  <button
    @click="$emit('click')"
    class="p-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
    :class="colorClasses"
  >
    {{ title }}
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  color: {
    type: String,
    default: 'blue'
  }
})

defineEmits(['click'])

const colorClasses = computed(() => {
  const colors = {
    blue: 'bg-blue-500 hover:bg-blue-600 text-white',
    green: 'bg-green-500 hover:bg-green-600 text-white',
    orange: 'bg-orange-500 hover:bg-orange-600 text-white',
    purple: 'bg-purple-500 hover:bg-purple-600 text-white',
    red: 'bg-red-500 hover:bg-red-600 text-white'
  }
  return colors[props.color] || colors.blue
})
</script>