# Recap_Siteweb — Carte de visite digitale

Site professionnel **HTML / CSS / JavaScript** pour **Alhassane TOURE** — Ingénieur logiciel & Architecte logiciel.

## Contenu

- Accueil, à propos, expertise, compétences
- Portfolio filtrable (Web, Mobile, Desktop, Architecture, UI/UX, Business)
- Services et solutions entreprises
- **Carte de visite digitale** (recto/verso, vCard, QR code, partage)
- CV en ligne + PDF
- Blog (aperçus) et formulaire de contact (`mailto:`)

## Lancer en local

Les fonctionnalités vCard, partage et QR fonctionnent mieux avec un petit serveur HTTP :

```bash
npx serve .
```

Puis ouvrir l’URL affichée (souvent `http://localhost:3000`).

## Configuration

Modifiez [`js/config.js`](js/config.js) pour :

- Coordonnées (email, téléphone, LinkedIn, WhatsApp)
- URL canonique (`canonicalUrl`) — utilisée pour le QR code et la vCard
- Chiffres clés (`stats`)

## Assets à personnaliser

| Fichier | Description |
|---------|-------------|
| `assets/Profil_ID.jpeg` | Photo professionnelle |
| `assets/CV_Alhassane_TOURE.pdf` | CV téléchargeable |
| `assets/og-image.jpg` | Image Open Graph (1200×630 recommandé) |
| `assets/favicon.svg` | Favicon |

## Déploiement GitHub Pages

1. Pousser la branche `main` sur [Recap_Siteweb](https://github.com/hassane7toure-hub/Recap_Siteweb).
2. GitHub → **Settings** → **Pages** → Source : **Deploy from branch**, branche `main`, dossier `/ (root)`.
3. Site publié : `https://hassane7toure-hub.github.io/Recap_Siteweb/`

Après activation de Pages, vérifiez que `canonicalUrl` dans `js/config.js` correspond à cette URL.

## Stack

HTML5, CSS3, JavaScript vanilla (i18n FR/EN, sans framework).
