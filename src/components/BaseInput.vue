<script lang="ts" setup>
defineProps<{
  type: string
  placeholder: string
  icon?: string
}>()
</script>

<template>
  <div class="input-group">
    <i :class="icon"></i>
    <input :type="type" :placeholder="placeholder" />
  </div>
</template>
