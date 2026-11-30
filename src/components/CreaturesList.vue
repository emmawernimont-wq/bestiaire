<script setup>
import { storeToRefs } from 'pinia'
import { useBestiaireStore } from '@/stores/bestiaire'
import CreatureCard from '@/components/CreatureCard.vue'

const store = useBestiaireStore()
// storeToRefs garde un LIEN VIVANT avec le store.
// Un simple « const { creatures } = store » prendrait une photo figée qui ne se mettrait plus à jour.
const { creatures } = storeToRefs(store)
</script>

<template>
  <div>
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ creatures.length }} créature{{ creatures.length > 1 ? 's' : '' }} à l'affiche
      </p>
    </div>

    <!-- Une carte par créature. :key = l'id, pour que Vue reconnaisse chaque carte -->
    <div v-if="creatures.length > 0" class="grid gap-8 sm:grid-cols-2">
      <CreatureCard v-for="creature in creatures" :key="creature.id" :creature="creature" />
    </div>

    <p v-else class="text-papier/70">
      Le bestiaire est vide… Toutes les créatures ont été bannies. Va en invoquer une nouvelle !
    </p>
  </div>
</template>