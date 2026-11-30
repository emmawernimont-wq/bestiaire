<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useBestiaireStore } from '@/stores/bestiaire'

// La route actuelle, pour savoir quel lien du menu mettre en évidence
const route = useRoute()

// Le store est utilisé ici, dans la racine chargée au démarrage :
// la mémoire est donc prête avant même qu'une vue soit chargée.
// (Il nous sert aussi pour le nombre de favoris dans la barre, une option du README.)
const store = useBestiaireStore()

const lienActif = 'border-2 border-ocre bg-ocre px-4 py-1 text-encre'
const lienInactif = 'border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre'
</script>

<template>
  <!-- En-tête : en dehors des vues, il reste affiché sur les deux écrans -->
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
      <RouterLink :to="{ name: 'bestiaire' }" class="block">
        <span class="block font-display text-sm tracking-[0.4em] text-algue">UNE SÉANCE DE MINUIT</span>
        <span class="poster-title block font-title text-4xl text-ocre sm:text-5xl">Le Bestiaire du Lac Noir</span>
      </RouterLink>

      <!-- RouterLink change d'écran sans recharger la page -->
      <nav class="flex gap-3 font-display text-xl tracking-widest">
        <RouterLink
          :to="{ name: 'bestiaire' }"
          :class="route.name === 'bestiaire' ? lienActif : lienInactif"
        >
          Bestiaire ({{ store.nombreFavoris }} ♥)
        </RouterLink>
        <RouterLink
          :to="{ name: 'invocation' }"
          :class="route.name === 'invocation' ? lienActif : lienInactif"
        >
          Invoquer
        </RouterLink>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-4 py-10">
    <!-- C'est ici que le routeur affiche la vue de la route actuelle -->
    <RouterView />
  </main>

  <footer class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center">
    <p class="font-title text-3xl text-ocre">— Fin ? —</p>
    <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
      EAFC Charlemagne · Défi Framework côté client
    </p>
  </footer>
</template>