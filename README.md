# AutoAds (nom provisoire)

SaaS où une équipe d'agents IA lance, gère et optimise les campagnes Meta et Google Ads d'une entreprise.

Phase 1 : landing page, inscription, brief en 3 étapes, espace agents (données de démonstration).

## Lancer en local

```bash
npm install
npm run dev
```

Sans `BLOB_READ_WRITE_TOKEN`, les comptes sont stockés dans `.data/` (local uniquement).

## Variables d'environnement

- `AUTH_SECRET` : signe les sessions et chiffre les enregistrements.
- `BLOB_READ_WRITE_TOKEN` : stockage privé Vercel Blob (ajouté automatiquement par Vercel).
