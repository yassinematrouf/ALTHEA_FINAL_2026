# Variables d'environnement Render

Fichiers `.env` prêts à copier dans le dashboard Render (un fichier par service).

> ⚠️ Ces fichiers contiennent des secrets. Ne les commite pas sur GitHub.

## Comment les ajouter sur Render

1. Va sur [dashboard.render.com](https://dashboard.render.com)
2. Ouvre ton **Web Service** (ex. `althea-auth-cart`)
3. Menu gauche → **Environment**
4. Clique **Add from .env** (ou **Add Environment Variable** une par une)
5. Ouvre le fichier correspondant dans ce dossier, **copie tout le contenu** (sans les lignes `# commentaire`)
6. Colle dans la zone de texte Render → **Save Changes**
7. Render redéploie automatiquement le service

## Quel fichier pour quel service ?

| Fichier | Service Render |
|---|---|
| `auth-cart.env` | `althea-auth-cart` |
| `support-service.env` | `althea-support` |
| `admin-service.env` | `althea-admin` |
| `catalog-service.env` | `althea-catalog` |
| `front.env` | ton front Next.js |

## À modifier avant déploiement

- **`FRONTEND_URL`** dans `auth-cart.env`, `support-service.env`, `admin-service.env` et `catalog-service.env` → URL réelle de ton front Render
- **`JWT_SECRET`** → génère un secret long et aléatoire pour la prod
- **URLs dans `front.env`** → remplace par tes vraies URLs Render après chaque déploiement

## Note sur PORT

Render injecte `PORT` automatiquement. Ne l'ajoute pas manuellement.
