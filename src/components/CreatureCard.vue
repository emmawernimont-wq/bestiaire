<script setup>
import { computed } from 'vue'
import { useBestiaireStore } from '@/stores/bestiaire'

// La SEULE donnée reçue du parent : la créature à afficher (on ne la modifie jamais ici)
const props = defineProps({
  creature: { type: Object, required: true },
})

const store = useBestiaireStore()

// « N° 01 » : l'id complété avec un 0 devant
const numero = computed(() => String(props.creature.id).padStart(2, '0'))
const favori = computed(() => store.estFavori(props.creature.id))
// Une carte penche à gauche, la suivante à droite (comme dans le template)
const inclinaison = computed(() => (props.creature.id % 2 === 0 ? 'rotate-1' : '-rotate-1'))
</script>

<template>
  <article
    class="paper border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
    :class="inclinaison"
  >
    <header class="flex items-start justify-between gap-2">
      <div>
        <p class="font-display text-sm tracking-widest text-encre/60">N° {{ numero }}</p>
        <h3 class="font-display text-3xl leading-none text-sang">{{ creature.nom }}</h3>
      </div>
      <span class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang">
        {{ creature.type }}
      </span>
    </header>

    <!-- La légende est facultative : on ne l'affiche que si elle existe -->
    <p v-if="creature.legende" class="my-3 border-y border-encre/30 py-2 text-base italic">
      « {{ creature.legende }} »
    </p>

    <dl class="mt-3 grid grid-cols-3 gap-2 text-center">
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♥ PV</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.pv }}</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.attaque }}</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.defense }}</dd>
      </div>
    </dl>

    <div class="mt-4 flex gap-2">
      <!-- Les boutons appellent directement un geste du store avec l'id : aucun $emit vers le parent -->
      <button
        type="button"
        :aria-pressed="favori"
        class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest"
        :class="favori ? 'bg-sang text-papier' : 'text-sang hover:bg-sang hover:text-papier'"
        @click="store.basculerFavori(creature.id)"
      >
        {{ favori ? '♥ En favori' : '♡ Ajouter aux favoris' }}
      </button>
      <button
        type="button"
        :aria-label="`Bannir ${creature.nom}`"
        class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
        @click="store.bannir(creature.id)"
      >
        ✕ Bannir
      </button>
    </div>
  </article>
</template>