# BeeStore — Front Angular

Interface de la plateforme BeeStore microservices : gestion des produits et passage de commandes.
Ce dépôt est utilisé comme sous-module de [beestore-platform](https://github.com/beestore-ms/beestore-platform).

- Angular 22 : composants standalone, signals, nouveau control flow
- Design SCSS sur mesure, sans librairie UI
- Formulaires réactifs avec validation alignée sur celle des microservices : les erreurs 400 renvoyées par l'API s'affichent sous chaque champ

## Fonctionnalités

| Page | Route | Microservice appelé |
|---|---|---|
| Liste des produits | `/produits` | product-service |
| Fiche produit | `/produits/:id` | product-service |
| Création / modification | `/produits/nouveau`, `/produits/:id/modifier` | product-service |
| Commandes (formulaire et historique) | `/commandes` | order-service |

## Démarrage

Les microservices et l'infrastructure doivent être démarrés au préalable (voir le README de `beestore-platform`).

```bash
npm install
npm start          # http://localhost:4200
```

## Appels à l'API en développement

Le front appelle des chemins relatifs (`apiUrl: '/api'`). Le serveur de développement Angular redirige chaque chemin vers le bon microservice grâce à `proxy.conf.json` :

| Chemin appelé par le navigateur | Redirigé vers |
|---|---|
| `/api/products/**` | http://localhost:8081 (product-service) |
| `/api/orders/**` | http://localhost:8082 (order-service) |

Dans l'onglet Network du navigateur, les requêtes apparaissent donc sur `localhost:4200`. Le navigateur ne parle qu'à une seule origine : aucune configuration CORS n'est nécessaire côté backend.

En production (`environment.ts`), `apiUrl` pointe vers l'API Gateway, qui remplacera le proxy de développement.

## Structure

```
src/app
├── core/
│   ├── models/        # Product, ProductRequest, Order, ApiError
│   └── services/      # produit.service, commande.service, gestion des erreurs API, toasts
├── features/
│   ├── produits/      # produit-list, produit-detail, produit-form
│   └── commandes/     # commande-list (formulaire + historique)
├── shared/            # icon, confirm-dialog, toast
├── app.ts / app.html  # layout (sidebar + barre du haut)
└── app.routes.ts      # routes lazy-loaded
```

## Build de production

```bash
npm run build      # -> dist/
```

## Audit des dépendances

```bash
npm audit
```
