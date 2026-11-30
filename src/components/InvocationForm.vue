<script setup>
import { reactive, ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useBestiaireStore, TYPES } from '@/stores/bestiaire'

const store = useBestiaireStore()
const router = useRouter()

// Ce que l'utilisateur tape, relié aux champs par v-model
const formulaire = reactive({
  nom: '',
  type: 'Lac',
  pv: null,
  attaque: null,
  defense: null,
  legende: '',
})

// On n'affiche les erreurs qu'après un premier essai d'envoi (pas dès l'arrivée sur la page)
const tentative = ref(false)

function estEntierEntre(valeur, min, max) {
  return Number.isInteger(valeur) && valeur >= min && valeur <= max
}

// Les règles du README. Une clé dans l'objet = une erreur pour ce champ.
const erreurs = computed(() => {
  const e = {}
  const nom = formulaire.nom.trim()

  if (nom.length === 0) e.nom = 'Le nom est obligatoire.'
  else if (nom.length < 2 || nom.length > 30) e.nom = 'Le nom doit faire entre 2 et 30 caractères.'

  if (!TYPES.includes(formulaire.type)) e.type = 'Choisis un type dans la liste.'
  if (!estEntierEntre(formulaire.pv, 1, 200)) e.pv = 'Entre 1 et 200.'
  if (!estEntierEntre(formulaire.attaque, 0, 50)) e.attaque = 'Entre 0 et 50.'
  if (!estEntierEntre(formulaire.defense, 0, 50)) e.defense = 'Entre 0 et 50.'
  if (formulaire.legende.trim().length > 80) e.legende = '80 caractères maximum.'

  return e
})

const estValide = computed(() => Object.keys(erreurs.value).length === 0)

function invoquer() {
  tentative.value = true
  if (!estValide.value) return                 // invalide : on ne crée rien, les erreurs s'affichent

  store.invoquer({
    nom: formulaire.nom.trim(),
    type: formulaire.type,
    pv: formulaire.pv,
    attaque: formulaire.attaque,
    defense: formulaire.defense,
    legende: formulaire.legende.trim(),
  })

  router.push({ name: 'bestiaire' })           // retour automatique à l'écran 1
}
</script>

<template>
  <!-- @submit.prevent : empêche l'envoi classique (qui rechargerait la page).
       novalidate : on désactive les bulles d'erreur du navigateur pour afficher les nôtres. -->
  <form
    novalidate
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
    @submit.prevent="invoquer"
  >
    <span class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang">
      DOSSIER CONFIDENTIEL
    </span>

    <div>
      <label for="nom" class="block font-display text-xl tracking-widest">Nom</label>
      <input
        id="nom"
        v-model="formulaire.nom"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        :aria-invalid="tentative && !!erreurs.nom"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
      <p v-if="tentative && erreurs.nom" class="mt-1 text-base text-sang">⚠ {{ erreurs.nom }}</p>
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest">Type</label>
      <select
        id="type"
        v-model="formulaire.type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option v-for="type in TYPES" :key="type" :value="type">{{ type }}</option>
      </select>
      <p v-if="tentative && erreurs.type" class="mt-1 text-base text-sang">⚠ {{ erreurs.type }}</p>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest">♥ PV</label>
        <!-- v-model.number : la valeur arrive comme un nombre, pas comme du texte -->
        <input
          id="pv"
          v-model.number="formulaire.pv"
          type="number"
          min="1"
          max="200"
          :aria-invalid="tentative && !!erreurs.pv"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="tentative && erreurs.pv" class="mt-1 text-base text-sang">⚠ {{ erreurs.pv }}</p>
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest">♠ Attaque</label>
        <input
          id="atk"
          v-model.number="formulaire.attaque"
          type="number"
          min="0"
          max="50"
          :aria-invalid="tentative && !!erreurs.attaque"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="tentative && erreurs.attaque" class="mt-1 text-base text-sang">⚠ {{ erreurs.attaque }}</p>
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest">♦ Défense</label>
        <input
          id="def"
          v-model.number="formulaire.defense"
          type="number"
          min="0"
          max="50"
          :aria-invalid="tentative && !!erreurs.defense"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="tentative && erreurs.defense" class="mt-1 text-base text-sang">⚠ {{ erreurs.defense }}</p>
      </div>
    </div>

    <div>
      <label for="legende" class="block font-display text-xl tracking-widest">Légende (facultatif)</label>
      <textarea
        id="legende"
        v-model="formulaire.legende"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        :aria-invalid="tentative && !!erreurs.legende"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
      <!-- Compteur de caractères, pour aider à respecter les 80 maximum -->
      <p class="text-right text-sm text-encre/60">{{ formulaire.legende.trim().length }} / 80</p>
      <p v-if="tentative && erreurs.legende" class="mt-1 text-base text-sang">⚠ {{ erreurs.legende }}</p>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <RouterLink :to="{ name: 'bestiaire' }" class="text-encre/70 hover:text-sang">
        ← Retour au bestiaire
      </RouterLink>
    </div>
  </form>
</template>