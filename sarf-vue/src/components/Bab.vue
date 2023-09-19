<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ babname: string, faa: string }>()

</script>

<template>

  <h3 class="bab">{{ babname }}</h3>
  <div class="gardanbox">
    <p id="gardan_sarrafa" class="gardan">{{ faa }}</p>
  </div>
</template>

<style scoped>
</style>
