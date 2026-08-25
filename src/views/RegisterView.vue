<script setup lang="ts">
import BaseInput from '@/components/BaseInput.vue'
</script>

<template>
  <h1>Registro</h1>
  <form>
    <BaseInput type="text" placeholder="Digite seu primeiro nome" />
    <BaseInput type="text" placeholder="Digite seu último nome" />
    <BaseInput type="password" placeholder="Digite sua senha" />
    <BaseInput type="password" placeholder="Confirme sua senha" />
    <button type="submit">Cadastrar</button>
  </form>
</template>

<style lang="stylus" scoped></style>
