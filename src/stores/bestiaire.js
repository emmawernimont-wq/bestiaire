import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

// Les types autorisés : utilisés par le formulaire et sa validation
export const TYPES = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']

// Clé utilisée dans le localStorage, et numéro de version de nos données sauvegardées
const CLE_STOCKAGE = 'bestiaire-du-lac-noir'
const VERSION = 1

// Les 6 monstres de départ du README
const CREATURES_DE_DEPART = [
  { id: 1, nom: 'La Chose des roseaux', type: 'Marais', pv: 40, attaque: 12, defense: 6, legende: "Ça bruisse dans les roseaux. Et ce n'est pas le vent." },
  { id: 2, nom: 'Le Veilleur du phare', type: 'Spectre', pv: 55, attaque: 18, defense: 4, legende: "Son faisceau balaie le lac. Il cherche quelqu'un." },
  { id: 3, nom: "L'Écailleux du lac noir", type: 'Lac', pv: 80, attaque: 25, defense: 15, legende: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs." },
  { id: 4, nom: 'La Momie du grenier', type: 'Spectre', pv: 35, attaque: 15, defense: 20, legende: 'Enroulée de bandelettes, elle attend dans la poussière.' },
  { id: 5, nom: 'Le Loup-garou du brouillard', type: 'Bête', pv: 120, attaque: 22, defense: 18, legende: 'On l\'entend hurler quand la brume monte du marais.' },
  { id: 6, nom: 'Le Savant maudit', type: 'Savant', pv: 70, attaque: 30, defense: 10, legende: 'Il voulait réveiller les morts. Il a réveillé pire.' },
]

// Lit la sauvegarde. Renvoie null si elle n'existe pas, est abîmée ou vient d'une ancienne version.
function chargerSauvegarde() {
  try {
    const texte = localStorage.getItem(CLE_STOCKAGE)
    if (!texte) return null                              // mémoire vide : premier lancement

    const donnees = JSON.parse(texte)
    const valide =
      donnees.version === VERSION &&                     // ancienne version → on ignore
      Array.isArray(donnees.creatures) &&
      Array.isArray(donnees.favoriIds) &&
      Number.isInteger(donnees.prochainId)

    return valide ? donnees : null
  } catch {
    return null                                          // JSON abîmé : on repart de zéro sans planter
  }
}

// Store écrit en Composition API (setup store) :
// ref() = les données, computed() = les valeurs déduites, function = les gestes
export const useBestiaireStore = defineStore('bestiaire', () => {
  const sauvegarde = chargerSauvegarde()

  // ===== DONNÉES =====
  // Les créatures : celles de la sauvegarde, sinon une COPIE des créatures de départ
  const creatures = ref(sauvegarde ? sauvegarde.creatures : CREATURES_DE_DEPART.map((c) => ({ ...c })))

  // L'information « est favori » vit ici : une liste d'identifiants, séparée des créatures.
  // La fiche d'un monstre reste ainsi une donnée pure, et les favoris ont un seul endroit où vivre.
  const favoriIds = ref(sauvegarde ? sauvegarde.favoriIds : [])

  // Compteur d'identifiants : il ne fait qu'augmenter, donc un id n'est jamais réutilisé,
  // même après avoir banni le monstre qui avait le plus grand numéro.
  const prochainId = ref(sauvegarde ? sauvegarde.prochainId : CREATURES_DE_DEPART.length + 1)

  // ===== VALEURS DÉDUITES (jamais stockées, donc toujours justes) =====
  const favoris = computed(() => creatures.value.filter((c) => favoriIds.value.includes(c.id)))
  const nombreFavoris = computed(() => favoris.value.length)
  const totalPv = computed(() => favoris.value.reduce((total, c) => total + c.pv, 0))
  const totalAttaque = computed(() => favoris.value.reduce((total, c) => total + c.attaque, 0))
  // Sans favori on renvoie 0, sinon on diviserait 0 par 0 et on obtiendrait NaN
  const attaqueMoyenne = computed(() =>
    nombreFavoris.value === 0 ? 0 : totalAttaque.value / nombreFavoris.value,
  )

  function estFavori(id) {
    return favoriIds.value.includes(id)
  }

  // ===== GESTES =====
  function retirerFavori(id) {
    favoriIds.value = favoriIds.value.filter((favoriId) => favoriId !== id)
  }

  function basculerFavori(id) {
    if (estFavori(id)) {
      retirerFavori(id)
    } else {
      favoriIds.value.push(id)
    }
  }

  function bannir(id) {
    // filter() crée une NOUVELLE liste sans ce monstre, et on remplace l'ancienne
    creatures.value = creatures.value.filter((c) => c.id !== id)
    retirerFavori(id)                                    // s'il était favori, il disparaît aussi des favoris
  }

  function invoquer(nouvelleCreature) {
    creatures.value.push({ id: prochainId.value, ...nouvelleCreature })
    prochainId.value++
  }

  // ===== SAUVEGARDE =====
  // À chaque changement (deep : même à l'intérieur des listes), on réécrit tout dans le localStorage
  watch(
    [creatures, favoriIds, prochainId],
    () => {
      try {
        localStorage.setItem(
          CLE_STOCKAGE,
          JSON.stringify({
            version: VERSION,
            creatures: creatures.value,
            favoriIds: favoriIds.value,
            prochainId: prochainId.value,
          }),
        )
      } catch {
        // stockage plein ou bloqué : l'application continue de marcher, sans sauvegarde
      }
    },
    { deep: true },
  )

  return {
    creatures, favoriIds, prochainId,
    favoris, nombreFavoris, totalPv, totalAttaque, attaqueMoyenne, estFavori,
    basculerFavori, retirerFavori, bannir, invoquer,
  }
})