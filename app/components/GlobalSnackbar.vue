<template>
  <v-snackbar v-model="open" :color="color" :timeout="3000" location="bottom">
    {{ message }}
  </v-snackbar>
</template>
<script setup>
const open = useState('snackbar-open', () => false)
const message = useState('snackbar-message', () => '')
const color = useState('snackbar-color', () => 'primary')
</script>
