<script setup>
import { storeToRefs } from 'pinia'
import { useBestiaireStore } from '@/stores/bestiaire'

const store = useBestiaireStore()
// Les données et valeurs calculées : avec storeToRefs (lien vivant)
const { favoris, nombreFavoris, totalPv, totalAttaque, attaqueMoyenne } = storeToRefs(store)
// Les gestes (fonctions) peuvent se récupérer directement
const { retirerFavori } = store
</script>

<template>
  <aside class="relative h-fit border-y-4 border-abysse bg-abysse/80 px-9 py-5 lg:sticky lg:top-6">
    <div class="film absolute inset-y-0 left-0 w-6" aria-hidden="true"></div>
    <div class="film absolute inset-y-0 right-0 w-6" aria-hidden="true"></div>

    <p class="font-display text-sm tracking-[0.4em] text-algue">SÉANCE DE MINUIT</p>
    <h2 class="font-title text-3xl text-ocre">Mes favoris</h2>
    <hr class="my-4 border-papier/20" />

    <!-- La liste s'il y a des favoris, sinon le message d'encouragement -->
    <ul v-if="nombreFavoris > 0" class="space-y-3">
      <li v-for="creature in favoris" :key="creature.id" class="flex items-center justify-between gap-2">
        <div>
          <p class="font-display text-xl leading-5 text-ocre">{{ creature.nom }}</p>
          <p class="text-base text-papier/70">♥ {{ creature.pv }} · ♠ {{ creature.attaque }}</p>
        </div>
        <button
          type="button"
          :aria-label="`Retirer ${creature.nom} des favoris`"
          class="border border-papier/40 px-2 text-papier/70 hover:border-sang hover:text-sang"
          @click="retirerFavori(creature.id)"
        >
          ✕
        </button>
      </li>
    </ul>
    <p v-else class="text-papier/70">
      Aucun favori pour l'instant. Qui oses-tu inviter à la séance ?
    </p>

    <dl class="mt-6 space-y-2 border-t-2 border-papier/20 pt-4">
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>FAVORIS</dt>
        <dd class="text-ocre">{{ nombreFavoris }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>PV TOTAUX</dt>
        <dd class="text-ocre">{{ totalPv }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE TOTALE</dt>
        <dd class="text-ocre">{{ totalAttaque }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE MOYENNE</dt>
        <!-- toFixed(1) : toujours une décimale (15 → « 15.0 ») -->
        <dd class="text-ocre">{{ attaqueMoyenne.toFixed(1) }}</dd>
      </div>
    </dl>
  </aside>
</template>