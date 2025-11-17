# Tu sais coder — Studio landing

Landing page Next.js pour présenter un studio produit full-stack mêlant design, automation et innovation.

## 🚀 Démarrage rapide

```bash
npm install
npm run dev
```

Visitez ensuite `http://localhost:3000`.

## 🧱 Stack principale

- Next.js 14 (App Router) & React 18
- TypeScript strict
- Fonts Google via `next/font`
- Styles custom en CSS global (glassmorphism + gradients)

## 📂 Structure clés

- `app/layout.tsx` — layout racine, typographie & métadonnées
- `app/page.tsx` — sections héro, process, stack et CTA
- `components/Typewriter.tsx` — animation texte typewriter
- `components/GlowCard.tsx` — cartes vitrées réutilisables
- `public/favicon.svg` — identité visuelle

## 🧪 Scripts utiles

- `npm run dev` — serveur local
- `npm run lint` — lint Next.js/TypeScript
- `npm run build` — build production
- `npm run start` — serveur production local

## 📦 Déploiement

Ce projet est prêt pour un déploiement Vercel (`vercel deploy --prod`). Le domaine cible configuré : `https://agentic-e7b89ea6.vercel.app`.
