import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // Mode « hash » : les adresses ressemblent à /#/invoquer.
  // Tout ce qui suit le # reste dans le navigateur et n'est jamais demandé au serveur.
  // Vercel ne reçoit donc toujours que « / » et renvoie index.html : pas d'erreur 404 au rechargement.
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'bestiaire',
      // Chargement à la demande : on ne fait PAS « import BestiaireView from … » en haut du fichier.
      // On donne une fonction qui importe la vue seulement quand on visite la route.
      // Au build, Vite en fait un fichier JS séparé.
      component: () => import('../views/BestiaireView.vue'),
    },
    {
      path: '/invoquer',
      name: 'invocation',
      component: () => import('../views/InvocationView.vue'),
    },
  ],
})

export default router