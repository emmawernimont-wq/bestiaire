<script setup>
// La vue ne fait qu'assembler ses deux composants : elle ne parle pas au store
import CreaturesList from '@/components/CreaturesList.vue'
import FavoritesAside from '@/components/FavoritesAside.vue'
</script>

<template>
  <section class="grid gap-10 lg:grid-cols-3">
    <CreaturesList class="lg:col-span-2" />
    <FavoritesAside />
  </section>
</template>