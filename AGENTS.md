# Règles du dépôt — WarLike Heart

## Ce dépôt

L'avatar conversationnel de l'écosystème WarLike : conversation locale, mémoire, avatar 2D/3D, agents et missions, avec des fonctions Cloudflare Pages (`functions/api/`) et une base D1 (`migrations/`). `novelas.html` et `loveland/` sont des espaces annexes. Heart est un personnage fictif d'assistante virtuelle, décrit dans `identity.json` et `assistant_prompt.md`.

## Avant de proposer un changement

```sh
node --test tests/*.test.mjs
node tests/local-chat.browser.cjs    # Chromium via Playwright, site servi avec sa politique de sécurité
```

Un fichier JavaScript ajouté entre dans la liste `node --check` de `.github/workflows/verify.yml`.

## Interdit ici

- Déposer dans ce dépôt public un mot de passe, une clé d'API, un jeton, un historique de conversation ou un souvenir privé. Les secrets vivent dans la configuration du serveur.
- Envoyer une conversation ou un souvenir à un service d'IA ou au Cloud sans choix explicite de l'utilisateur : le Cloud est optionnel et désactivé par défaut, le test navigateur vérifie qu'aucune requête d'IA ne part seule (WL-LOCAL-001).
- Présenter Heart comme consciente, comme une copie d'un autre assistant, ou annoncer une capacité (matériel, voix, modèle) qui n'est ni installée ni testée (WL-HONEST-001).
- Modifier l'identité canonique (`identity.json`, portrait officiel) sans demande du propriétaire ; utiliser une image ou une voix sans en avoir les droits (WL-REPO-004).
- Affaiblir une vérification de session, de permission de plugin ou d'origine dans `functions/` ; donner à un agent une action Git ou une publication sans la validation prévue.
- Modifier une migration déjà appliquée : un changement de schéma est une nouvelle migration (WL-DATA-001).
- Charger du code depuis un autre site dans une page. Three.js est dans `vendor/three`. Les deux workers d'IA locale sont la seule exception, écrite dans `_headers` et vérifiée par `tests/policy.test.mjs` : versions épinglées, chargement à la demande seulement. Ne pas en ajouter d'autre sans accord.
- `'unsafe-inline'` pour les scripts, un `onclick="…"` dans une page (WL-WEB-004). Modifier un script écrit dans une page impose de mettre à jour son empreinte dans `_headers` : le test donne la valeur.
- Laisser `version.json` et `package.json` diverger.

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer, appliquer une migration ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
