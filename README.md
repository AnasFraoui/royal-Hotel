# Hôtel Atlas Royal — Démo de réservation d'hôtel

Application web **React + Vite** de gestion et de réservation d'hôtel, en **mode démonstration** :
aucun serveur n'est nécessaire et **toutes les données sont fictives**. Elles sont conservées dans le
navigateur du visiteur (localStorage) et ne quittent jamais son ordinateur.

## Fonctionnalités
- Connexion / inscription (comptes de démonstration)
- Catalogue de 9 chambres, filtres par type, tri par prix
- Panier, réservation avec calcul du prix selon le nombre de nuits, protection contre la double réservation
- Paiement **simulé** (aucun vrai paiement)
- Espace administrateur : tableau de bord, réservations (changement de statut), clients

## Comptes de démonstration
| Rôle | Email | Mot de passe |
|---|---|---|
| Client | client@demo.com | client123 |
| Administrateur | admin@demo.com | admin123 |

Le bouton **« Réinitialiser la démo »** (espace admin) remet les données à zéro.

## Lancer en local
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère le dossier dist/
```

## Déploiement gratuit (Cloudflare)
- Build command : `npm run build`
- Le fichier `wrangler.jsonc` publie le dossier `dist/` et redirige toutes les URL vers l'application
  (nécessaire pour `/home`, `/admin`…).

## Utiliser un vrai back-end (optionnel)
Par défaut, la démo utilise le faux back-end `src/Services/demoBackend.js`.
Pour utiliser le vrai back-end Laravel, créez un fichier `.env.local` :
```
VITE_API_URL=http://localhost:8000/api
```

## Remarque
Le nom, l'adresse, le téléphone et l'email de l'hôtel sont **fictifs**. Les mots de passe de démonstration
sont volontairement publics : ne jamais les réutiliser ailleurs.
