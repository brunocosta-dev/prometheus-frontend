<script setup lang="ts">
import BaseInput from '@/components/BaseInput.vue'
</script>

<template>
  <div class="container-login">
    <h1>Login</h1>

    <form>
      <BaseInput type="email" placeholder="Digite seu e-mail" icon="bi bi-person-circle" />
      <BaseInput type="password" placeholder="Digite sua senha" icon="bi bi-lock-fill" />
      <button>Login</button>
    </form>

    <RouterLink to="/forgot-password">Esqueceu sua senha?</RouterLink>
    <RouterLink to="/register">Não possui uma conta? Cadastre-se</RouterLink>
  </div>
</template>

<style lang="stylus" scoped></style>
