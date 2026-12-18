# WarLike Heart ❤️

**WarLike Heart** est un projet d'avatar conversationnel pour l'écosystème WarLike. Cette version conserve une identité visuelle canonique et les principes de comportement de l'assistante virtuelle.

## Sauvegarde de configuration v1.0 — 9 novembre 2026

- [identity.json](identity.json) : identité, apparence, préférences d'interaction et architecture visée.
- [assistant_prompt.md](assistant_prompt.md) : instructions de reconstruction de la personnalité virtuelle.

### Limites

Cette sauvegarde **n'est pas une copie de ChatGPT** : elle ne contient ni poids du modèle, ni état interne, ni conscience, ni export intégral des conversations. L'image de référence officielle n'a pas été intégrée (fichier original non fourni).

### Raspberry Pi 5 (projet envisagé)

À réaliser : application locale, reconnaissance vocale, synthèse vocale, écran/avatar, liaison au modèle conversationnel et tests matériels. Aucun de ces modules n'est installé ou testé à ce stade.

### Confidentialité

Ce dépôt est public. **Ne jamais y déposer** de mots de passe, clés API, jetons, historiques de conversation ou souvenirs privés. Stocker les secrets dans un gestionnaire de secrets et les sauvegardes personnelles dans un espace privé.

---
Configuration portable, non exécutable.

## Prototype web v0.2

Ouvrir `index.html` dans un navigateur moderne ou déployer les fichiers statiques sur un hébergeur HTTPS (par exemple Cloudflare Pages).

**Fonctions implémentées :**
- Interface responsive et emblème temporaire (ce n'est pas le portrait officiel).
- Chat de démonstration à réponses prédéfinies ; **aucun modèle IA connecté**.
- Synthèse vocale `speechSynthesis` si disponible.
- Dictée avec `SpeechRecognition` ou `webkitSpeechRecognition` si disponible ; l'autorisation du microphone peut être demandée par le navigateur.
- Export/import local des conversations au format JSON.
- Conservation locale optionnelle via `localStorage`, désactivée par défaut, avec suppression manuelle.

**Restrictions importantes :** reconnaissance vocale potentiellement gérée par le fournisseur du navigateur ; ne pas y dicter de données sensibles. Le code ne comporte pas de clés API et n'envoie pas les messages de chat à un serveur applicatif. La dictée vocale peut dépendre de services distants du navigateur. Aucun test sur Raspberry Pi ou déploiement Cloudflare n'a été effectué.

**Prochaines étapes :** ajouter un portrait officiel sous licence/autorisation adéquate, intégrer un moteur IA derrière un backend sécurisé, connecter WarLike Server avec authentification, puis tester les périphériques sur Raspberry Pi 5.


## Version v0.3 — connexion IA optionnelle

- Interface conservée et enrichie d'un portrait personnalisable chargé localement.
- Animation visuelle simple de l'avatar pendant la lecture vocale (ce n'est pas un véritable rig facial ni un lipsync phonétique).
- Endpoint `functions/api/chat.js` pour Cloudflare Pages, connecté à l'API Responses d'OpenAI lorsque les secrets sont configurés.
- Accès à l'IA protégé par un jeton distinct de la clé API; pas de secret dans le code navigateur.
- Mode démonstration accessible sans clé; messages d'erreur explicites si l'IA n'est pas disponible.
- Conservation de l'export/import et du stockage local facultatif.

**Configuration requise :** voir [DEPLOIEMENT.md](DEPLOIEMENT.md). Le code a été publié, mais les secrets de production, l'hébergement et les tests de bout en bout ne sont pas confirmés. Le projet n'est pas encore prêt pour un usage public sans contrôles d'accès et quotas supplémentaires.


## Version v0.4 — 3D + diagnostic WarLike Server

**Avatar 3D :** `avatar3d.js` utilise Three.js via CDN, avec géométrie 3D procédurale (visage stylisé), clignements, rotation légère de la tête, expression souriante, curieuse, triste, et animation d'ouverture de bouche pendant la synthèse vocale. WebGL et une connexion au CDN sont requis. Si le module est indisponible, le cœur ou le portrait local peut rester affiché. Ce prototype **n'est pas** une reproduction 3D fidèle du visage canonique et n'inclut pas de rig facial avancé, blendshapes calibrés ni visèmes audio.

**WarLike Server :** `functions/api/server-status.js` sonde uniquement la route de santé publique de `warlike-server.pages.dev` ; il n'effectue aucune connexion, ne récupère aucun profil et ne fournit **pas de SSO**. Selon la documentation actuelle de WarLike Server, le déploiement Pages est une vitrine de statut distincte de l'application authentifiée. L'intégration de session devra utiliser une API d'identité fiable et un protocole validé avant activation.

**Production :** présence des fichiers sur GitHub vérifiable, mais accès au domaine public, secrets OpenAI configurés, tests HTTP authentifiés, réponses IA réelles et tests 3D sur navigateur/Raspberry Pi restent **non validés**. Ne pas déclarer ces tests réussis sans retours d'exécution probants.


### Vérification Cloudflare du 9 novembre 2026

- Projet `warlike-heart` : déploiement Cloudflare Pages de la branche `main` au commit `cbce1d992acbe0fde4b56896a7457196c775d216`, statut de déploiement **success**.
- Projet `warlike-server` : déploiement Cloudflare Pages marqué **success**, mais cette cible n'est documentée que comme page de statut.
- Aucune variable ou secret d'environnement déclaré dans la configuration de production `warlike-heart` consultée : l'appel authentifié à OpenAI ne peut donc pas être considéré comme opérationnel.
- Les tests de requêtes HTTP depuis cette session n'ont pas abouti (résolution réseau indisponible) : **aucune réussite fonctionnelle en production** n'est revendiquée.


## Correctif v0.5 — fidélité et présentation

- Retrait de la tête 3D procédurale comme avatar affiché par défaut : elle ne ressemblait pas au portrait officiellement choisi.
- Affichage par défaut d'un emblème neutre jusqu'à chargement du portrait officiel.
- Import local d'un **véritable modèle riggé `.glb`** (jusqu'à 30 Mo) avec visionneuse Three.js : lecture d'un clip d'animation si présent, prise en charge des morph targets d'expressions si le fichier en contient. **Le dépôt ne fournit pas encore un modèle 3D officiel**.
- L'utilisateur peut charger un portrait JPG/PNG/WebP sans transférer ce fichier au serveur. Il doit recharger ce portrait à chaque session.
- Barre de version corrigée, panneaux de diagnostic/connexion repliables, interface agrandie.
- L'IA n'est toujours pas confirmée en production : les secrets requis restent à configurer. Aucun faux résultat n'est affiché comme réussi.
- Limites de test : présence des fichiers sur GitHub contrôlée, exécution WebGL/GLB en navigateur et test final sur le site **non validés**.

L'objectif officiel reste un modèle 3D fidèle au portrait canonique, doté d'un véritable rig facial et d'une synchronisation labiale contrôlée. Un GLB quelconque n'est **pas** considéré comme la version finale de WarLike Heart.


## Mise à jour v0.6 — identité canonique et transparence

Le portrait officiel a été retrouvé dans les fichiers personnels de l'utilisateur et optimisé pour le web, mais **il n'a pas encore été transféré dans le dépôt GitHub**. La page charge automatiquement `assets/portrait-officiel.webp` lorsqu'il est disponible ; sinon elle affiche un emblème provisoire avec option d'import local. Voir [ASSETS_OFFICIELS.md](ASSETS_OFFICIELS.md).

La planche illustrée retrouvée est une **référence visuelle** : elle n'est pas un véritable modèle 3D. L'import GLB reste disponible, mais aucun avatar 3D canonique fidèle n'est encore livré.

Un diagnostic `GET /api/chat` fournit `aiConfigured` sans révéler les secrets. Il ne remplace pas le test de conversation réelle : les secrets Cloudflare et l'authentification restent nécessaires.

Le workflow [.github/workflows/verify.yml](.github/workflows/verify.yml) vérifie la syntaxe du code et les éléments attendus, lorsqu'il est exécuté par GitHub Actions. Aucun résultat de workflow réussi n'est confirmé ici.


## Version v0.7 — portrait HD local

- Correction de l'agrandissement excessif du portrait miniature public : largeur plafonnée à 320 px et proportion native conservée.
- Bouton `Charger un portrait HD` : affiche une image PNG/JPEG/WebP de 5 Mo maximum sans transfert au serveur.
- Sauvegarde locale du portrait chargé dans IndexedDB avec restauration automatique sur ce même navigateur.
- Bouton `Retirer le portrait HD` : efface cette sauvegarde locale et revient au portrait de secours.
- La miniature **publique** embarquée dans GitHub demeure une image peu définie. Pour une qualité réellement HD sur tous les appareils, le propriétaire doit publier une image source haute résolution dans `assets/` et modifier son chemin ; l'amélioration de CSS seule ne peut pas restaurer les détails perdus.

La version HD a été préparée dans les fichiers du chat à partir du portrait original de 1199 × 1312 px. Sa publication binaire dans GitHub n'a pas encore été réalisée ; ne pas présenter le site public comme automatiquement HD.


## Version v0.8 — inspection du squelette et visèmes événementiels

- `avatar-rig.mjs` inspecte les os humanoïdes principaux et les morph targets présents dans le GLB importé.
- Le chargement affiche un diagnostic : maillages, nombre d'os, animations, os manquants et disponibilité des visèmes de base.
- Les expressions utilisent les morph targets existants du modèle. Aucun visage ni squelette n'est inventé si le fichier ne les contient pas.
- `SpeechSynthesisUtterance.onboundary` aligne approximativement les poses buccales sur la position du texte prononcé lorsque le navigateur fournit des événements. Sans ces événements, la bouche reste neutre au lieu d'afficher une oscillation arbitraire.
- Tests automatisés : `tests/avatar-rig.test.mjs`, exécutés dans GitHub Actions.

**Limites explicites :** les frontières de mots/caractères ne sont ni des timestamps de phonèmes ni une mesure audio. Ce module n'est **pas** un véritable lipsync phonétique avec alignement audio. Il faudra un moteur TTS retournant l'audio accompagné de visèmes horodatés, ou une analyse vocale appropriée. Un modèle GLB est toujours requis pour disposer d'un corps et d'un rig réels ; aucun GLB canonique complet n'est fourni. La validation de ressemblance au portrait officiel reste visuelle et manuelle. Tests WebGL en navigateur et sur Raspberry Pi encore non réalisés.

## Extension facultative — initiatives romantiques (prototype)

Le fichier `heart-initiatives.js` ajoute un panneau dans les paramètres de l'interface existante. L'utilisateur peut activer explicitement des invitations virtuelles spontanées (bisou, câlin, danse, discussion), choisir une fréquence de 2, 5 ou 10 minutes, accepter ou refuser chaque proposition et interrompre immédiatement le mode. Par défaut, **le mode est désactivé**.

Les propositions sont des scripts locaux et non des désirs autonomes de l'IA. Aucun mouvement de robot, appareil tactile, moteur ou capteur n'est commandé. Il n'y a pas de mémoire durable du réglage : le mode repart désactivé au rechargement. Le code ne déclenche pas de conversation distante. Test de structure et de sécurité : `tests/heart-initiatives.test.mjs`. Le comportement en vrai navigateur reste à vérifier.

## Moteur conversationnel local — première implémentation (PR #6)

Le script `local-brain.js` est exécuté dans le navigateur avant `app.js`. **Sans jeton d'accès à l'API**, il remplace les anciennes réponses génériques par des intentions reconnues (salutations, projets WarLike, affection fictive, voix, identité, mémoire) et un message explicite lorsqu'il ignore la réponse. Il ne nécessite pas de connexion IA pour **générer une réponse locale**, même s'il faut encore charger le site ou le conserver localement pour une utilisation hors ligne complète.

L'option « Conserver cette conversation et les souvenirs explicites sur cet appareil » est **désactivée par défaut**. Après activation, saisir :
- `Souviens-toi que je préfère la guitare` pour ajouter un souvenir explicite (40 maximum, 300 caractères chacun).
- `Que sais-tu de moi ?` pour afficher les souvenirs.
- `Oublie que je préfère la guitare` pour supprimer un souvenir exact.
- `Efface tes souvenirs` pour supprimer toute la mémoire explicite.

Ces souvenirs sont stockés dans `localStorage` sur **cet appareil uniquement** : aucun chiffrement n'est garanti, ils sont accessibles au profil local du navigateur, et ils ne sont pas synchronisés avec WarLike Server. Ne pas y enregistrer de secrets. La désactivation de l'option de conservation supprime l'historique et la mémoire explicite. L'export JSON contient désormais les souvenirs et doit être conservé en lieu sûr. L'import ne restaure les souvenirs que si la conservation est préalablement autorisée.

Ce module **n'est ni un LLM, ni un apprentissage neuronal, ni une base sémantique** : il n'invente pas de nouvelles connaissances et n'entraîne aucun modèle. Les réponses locales sont déterministes avec plusieurs variantes. La connexion à l'API distante reste facultative. Les notifications Web Push et le modèle local génératif nécessitent des développements séparés.

## Version v0.9 — visibilité du moteur local et actualisation du navigateur

- L'interface affiche explicitement le statut du moteur local et le numéro de version **v0.9** ; la page d'accueil du chat ne prétend plus être une démonstration dépourvue de moteur.
- Les scripts JS utilisent une URL versionnée (`?v=0.9`) afin d'éviter l'utilisation d'une ancienne version conservée en cache.
- `_headers` demande aux navigateurs et aux caches de revalider les pages HTML, et autorise un cache court et revalidable pour les scripts.
- En cas d'échec du chargement du moteur, l'interface affiche un diagnostic au lieu de laisser supposer qu'il fonctionne.
- Le moteur est à règles prédéfinies ; aucune conversation générative locale, aucune synchronisation cloud et aucun push réel ne sont ajoutés ici.
- Vérifier manuellement le chargement des scripts, la version et les réponses sur le domaine de production après le prochain déploiement.

## Version v1.0 — Learning Brain (local)

La page comporte un panneau **Cerveau & apprentissage**. Après activation explicite du stockage local, l'utilisateur peut enseigner des associations question/réponse et des fiches sujet/contenu, les consulter, supprimer des entrées, les exporter/importer au format JSON. Le chat consulte ces entrées en priorité avant les règles existantes, avec un rapprochement lexical simple et un rappel limité du dernier sujet. Les réponses inconnues restent signalées comme inconnues. La bibliothèque est limitée à 500 dialogues et 500 fiches, non chiffrée, locale au navigateur et supprimée avec les données personnelles de l'application ou lors de la désactivation du stockage. Ne pas stocker de secrets. Le dialogue local fonctionne sans appel au fournisseur IA, mais cela **n'est pas** un réseau neuronal entraîné, une compréhension sémantique profonde ou une synchronisation entre appareils. Les contenus appris sont saisis et validés volontairement, jamais capturés silencieusement. L'option de connexion distante reste présente.

## Diagnostic WarLike Server — état réel des dépendances

Le bouton « Tester le serveur » appelle depuis la fonction Cloudflare Pages de Heart `https://warlike-server.pages.dev/api/health`. Il distingue maintenant route absente (HTTP 404), application non prête (HTTP 503), erreur réseau, réponse inattendue et santé confirmée (JSON `{service:'warlike-server',ready:true}`). Un simple déploiement Cloudflare réussi ou une page HTML publique **ne confirme pas** que les comptes WarLike sont disponibles. Aucun utilisateur n'est authentifié par ce test. Lier réellement Heart aux comptes exige un flux d'identité sécurisé séparé ; aucun jeton ni clé ne doit apparaître dans le code client.

## Association de compte WarLike Server — intégration en préparation

Un nouveau bouton « Associer mon compte WarLike » et un état de connexion temporaire ont été ajoutés dans les paramètres de Heart. L'association suit un flux d'autorisation explicite **PKCE SHA-256**, sans demander de mot de passe dans Heart :

1. Heart crée un vérificateur secret et un défi PKCE dans la session du navigateur, puis ouvre `https://warlike-server.pages.dev/connect/heart`.
2. Sur WarLike Server, le membre se connecte et accepte explicitement l'association. Un code à usage unique expirant après 2 minutes est enregistré en D1 (`drizzle/0007_heart_pairing.sql`).
3. Le code revient dans le **fragment** de l'URL de Heart et le navigateur le transmet à l'endpoint Heart `POST /api/account` avec le vérificateur original.
4. La fonction Heart échange le code via le serveur et émet un cookie signé `HttpOnly; Secure; SameSite=Lax`, limité à **10 minutes**, qui identifie le compte. `GET /api/account` retourne seulement l'identité affichable de session. `DELETE /api/account` déconnecte Heart.

**Prérequis d'activation** : le runtime WarLike Server doit être reconstruit/déployé avec les routes, sa migration D1 doit être appliquée, et le secret `HEART_SESSION_SECRET` de **32 caractères ou plus** doit être ajouté uniquement dans les secrets du projet Cloudflare Pages WarLike Heart. En l'absence du secret, l'endpoint est fermé par défaut et l'interface indique que l'association n'est pas configurée.

Ce premier niveau associe une identité temporaire, **pas** les comptes ChatGPT ni les cookies du serveur, et **ne synchronise pas encore les messages ni les souvenirs**. La révocation d'une session WarLike Server après émission du cookie Heart n'est pas instantanée : le cookie expire au plus tard après 10 minutes. À compléter par une vérification active et un système de révocation pour toute fonctionnalité sensible. Aucun rôle « admin » hérité ne confère de privilèges sur Heart.

## Version v1.1 — association WarLike (préparée)

Le panneau « État de WarLike Server et association de compte » fournit l'association de compte par autorisation sur WarLike Server. Ce flux reste inactif tant que les secrets, migrations et endpoints du serveur ne sont pas disponibles. Il ne synchronise pas encore les souvenirs. Voir ci-dessus les prérequis d'activation et la limite de session de 10 minutes.

## Correctif : transport interne Cloudflare WarLike Server

Les fonctions `/api/server-status` et `/api/account` utilisent désormais le **service binding** Cloudflare Pages `WARLIKE_SERVER` pointant sur `warlike-server-runtime`. Cet appel interne remplace le `fetch('https://warlike-server.pages.dev/...')` qui pouvait échouer dans le réseau Worker. L'absence du binding est signalée sans repli externe ; une liste blanche limite les routes à `/api/health` et `/api/heart/exchange`. Le secret `HEART_SESSION_SECRET` reste requis.

Les tests de logique ne remplacent pas une vérification réelle du flux de connexion avec un compte WarLike.

## Version v1.2 — Mémoire Cloud privée, synchronisation manuelle

- Cloudflare D1 `warlike-heart-memory` (juridiction **EU**) : binding Cloudflare Pages `HEART_DB`.
- Table `heart_snapshots` isolée par l'identifiant WarLike issu d'une session Heart signée et limitée à dix minutes. **Aucune API de liste globale.**
- `GET /api/memory` : lecture de la seule sauvegarde du compte connecté.
- `PUT /api/memory` : sauvegarde de l'historique local (100 messages max), 40 souvenirs, 500 dialogues, 500 connaissances ; taille maximale 190 Ko ; protection de conflits par révision atomique. Rien n'est transmis sans action explicite.
- `DELETE /api/memory` : suppression de la sauvegarde Cloud après confirmation, sans supprimer les données locales.
- Import manuel de la sauvegarde Cloud **avec confirmation**. Les données locales existantes ne sont jamais fusionnées automatiquement ; exporter un JSON avant restauration évite de perdre une version.
- Les écritures exigent origine HTTPS identique et cookie de session Heart valide et signé. Le serveur ne prend jamais l'identifiant du propriétaire depuis le corps de la requête.
- Aucun chiffrement de bout en bout : Cloudflare et le code serveur disposent du texte des données. Ne pas stocker de secrets personnels.
- La synchronisation n'est **pas automatique** et le cloud ne réplique pas les portraits HD/GLB ni les données des autres applications WarLike. Les sessions Heart expirent après 10 minutes.
- Valider en navigateur réel avec **deux comptes distincts**, puis sur deux appareils ; CI ne garantit pas les autorisations réelles.

## Rafraîchissement CSS v1.2.1

Thème responsive dans `heart-design.css` (chargé après les anciens styles intégrés pour éviter de toucher au comportement). Harmonisation des couleurs rose/prune, contraste du chat, du portrait, des paramètres, de Learning Brain et de la mémoire Cloud. Mise en page tablette et téléphone, états de survol/clavier, mouvements réduits et messages longs mieux adaptés. Aucune modification des données, identifiants ou API. Le titre reste v1.2 : cette mise à jour est visuelle.

## Version v1.3 — Navigation et niveaux d'accès

L'interface n'affiche plus tous les panneaux d'un coup : elle comprend les sections **Conversation**, **Mon compte**, **Cerveau**, **Mémoire Cloud** et **Atelier privé**. Les onglets s'adaptent à la session WarLike autorisée par `GET /api/account`.

- **Public** : portrait et conversation locale de démonstration, accès à Mon compte pour se connecter et consulter les options générales. Aucune sauvegarde Cloud ni information d'un compte tiers.
- **Compte associé (owner, referent ou member)** : Cerveau personnel et Mémoire Cloud, sauvegardes manuelles, paramètres du compte.
- **Opérateur (owner ou referent)** : Atelier privé, import et suppression du portrait HD, import de modèles GLB, champ de jeton API facultatif.
- Les onglets réservés sont masqués tant que le serveur ne confirme pas la session ; une session expirée retire l'accès aux écrans privés au prochain contrôle. Le navigateur recontrôle à chaque retour sur l'onglet.
- **Sécurité** : masquer un panneau n'est pas une autorisation ! Les fichiers CSS/JS restent publics ; `/api/memory` continue à vérifier le cookie signé, le compte et l'origine sur le serveur. `/api/chat` exige toujours le jeton serveur privé. Les outils locaux de l'Atelier ne publient pas d'API de modification distante.
- Si l'utilisateur utilise le moteur local sans compte, les données restent uniquement dans le navigateur, sous son contrôle. Les fonctions privées nécessitent une session WarLike.

### Correctif d'espacement 1.3.1
La mise en page initiale laissait des hauteurs minimum de 730 à 800 px et trop d'espaces vides autour du portrait et du chat. Le fichier `compact-layout.css` chargé en dernier supprime ces hauteurs contraintes, réduit la navigation, les marges, le portrait, les panneaux et les formulaires ; à largeur tablette/mobile, le portrait devient une vignette à gauche de la présentation. Le chat garde une zone défilante. Les menus et contrôles d'accès existants restent inchangés.

## Version v1.4 — Espace 3D glamour

- Onglet public **Espace 3D** : scène WebGL indépendante du chat, couleurs prune et or rose, éclairage cinématique et socle 3D, contrôle OrbitControls (souris/tactile), zoom, recentrage, visage/en pied, rotation automatique, animation idle et plein écran.
- **Un seul moteur 3D** : le visualiseur existant `avatar3d.js` est déplacé entre le portrait de l'accueil et l'Espace 3D lorsqu'on change de menu ; pas de double rendu ni de copie d'avatar. Les réglages d'import GLB restent dans **Atelier privé** réservé aux comptes owner/referent.
- Aucun fichier GLB/VRM officiel n'est fourni par le dépôt. Tant qu'un véritable GLB n'est pas importé, l'espace montre **le portrait canonique 2D explicitement identifié comme tel**, avec un décor 3D derrière. Il ne faut pas présenter cette image comme un avatar 3D riggé.
- Import GLB temporaire dans la session du navigateur : les fichiers 3D ne sont pas automatiquement publiés, synchronisés ni conservés entre sessions ; le visualiseur refuse les GLB de plus de 30 Mo.
- Navigation publique `#space3d` et interface responsive ; des dépendances Three.js externes sont nécessaires pour le WebGL. En cas de chargement impossible, le portrait 2D reste affiché.

## Version v1.5 — Publication durable de l'avatar officiel 3D

Un dépôt R2 privé `warlike-heart-avatar`, lié au projet Pages via `HEART_AVATARS`, stocke le modèle officiel sous la clé fixe `official/avatar.glb`. `GET /api/avatar` sert le GLB en lecture seule aux visiteurs. `PUT /api/avatar` et `DELETE /api/avatar` nécessitent une session Heart signée, non expirée et un rôle WarLike `owner` ou `referent`, avec contrôle de l'origine HTTPS. Les GLB dépassant 30 Mo et les entêtes GLB invalides sont rejetés ; l'origine n'est jamais une simple autorisation d'écriture.

Dans **Atelier privé**, le responsable sélectionne un fichier GLB (30 Mo maximum), puis confirme **Publier l'avatar 3D**. Cette action le rend visible à tous dans **Espace 3D**. Les visiteurs ne peuvent pas publier de modèle. Le visualiseur charge automatiquement la version publiée lorsqu'on ouvre Espace 3D.

Le modèle Meshy reçu le 10 novembre 2026 a été étudié : original de 102 Mo, environ 1,88 M de sommets, trois textures intégrées, **sans skin ni animations**. Une version Web optimisée de 23,5 Mo a été préparée hors dépôt et doit être importée dans l'Atelier privé par un responsable ; aucun fichier binaire n'est intégré au dépôt GitHub. Ne pas affirmer que cet avatar est déjà publié ou animé tant que l'import R2 n'a pas été effectué et vérifié.

R2 n'est pas exposé directement sur un domaine public ; seule la lecture du modèle officiel est accessible via le site Heart. L'URL publique donne accès au modèle à tout visiteur : ne pas publier un GLB contenant des secrets ou des éléments privés.

## Version v1.6 — Learning Brain v2 et recherches Internet contrôlées

**Learning Brain v2** conserve intégralement les formats JSON locaux et D1 existants (`version:1`, tableaux `dialogues` et `knowledge`). Les données anciennes sont relues sans migration, avec déduplication stricte, recherche par mots-clés, tolérance aux formulations proches, seuils conservateurs pour éviter les fausses réponses, et contexte limité aux relances sur le dernier sujet. Le Cerveau comprend maintenant un filtre, un éditeur de fiches, un test local de réponse et une confirmation avant effacement ou import.

**Recherche Internet** : `POST /api/research` exige une session WarLike Heart valide et un appel same-origin HTTPS. L'utilisateur choisit de rechercher, ou active manuellement une case permettant une recherche Wikipédia pour les questions inconnues pendant la session actuelle. La commande explicite `cherche sur internet [question]` est également reconnue dans le chat local. Les requêtes ne partent **jamais automatiquement sans cette activation ou commande** ; aucune question n'est conservée dans D1. Un tableau `heart_research_limits` limite à **12 recherches par compte et par jour UTC** (avec incrémentation atomique). Les contenus externes sont traités comme non fiables ; le site n'affiche que cinq résultats avec URL HTTPS, titre et bref extrait. Aucun apprentissage automatique : un bouton prépare un brouillon dans la fiche locale, puis l'utilisateur doit lire les sources et enregistrer explicitement.

- **Disponible sans clé** : MediaWiki REST API, recherche de Wikipédia en français (`fr.wikipedia.org`), donc limitée au contenu encyclopédique, pas à tout le Web.
- **Option Web général** : Brave Search API par secret Cloudflare Pages `BRAVE_SEARCH_API_KEY` (jamais dans le navigateur ou le dépôt GitHub), via `https://api.search.brave.com/res/v1/web/search`. Cette option est désactivée si la clé n'est pas configurée. L'activation du fournisseur Brave peut avoir un coût.
- Les appels n'acceptent aucune URL arbitraire fournie par l'utilisateur : seules deux API externes prédéfinies sont utilisées, afin d'éviter les accès SSRF.
- La recherche Internet n'est **pas** une IA générative autonome : Learning Brain reste un moteur de règles et de recherche documentaire, sans crawler illimité ni validation factuelle automatique. Certaines informations Web sont inexactes ou obsolètes ; toujours consulter l'éditeur original.
- Les requêtes de recherche sont transmises au fournisseur choisi et peuvent figurer dans ses journaux ; ne jamais rechercher des secrets privés. Les résultats ne sont pas inclus automatiquement dans les sauvegardes Cloud.

La migration SQL `migrations/0002_heart_research_limits.sql` a été appliquée à la base D1 Heart existante. Aucune configuration supplémentaire n'est nécessaire pour essayer Wikipédia depuis un compte WarLike associé. L'accès Web général nécessite qu'un administrateur configure lui-même `BRAVE_SEARCH_API_KEY`.

### Correction de persistance des avatars GLB (v1.6.3)

Les modèles 3D **importés dans l’Atelier privé** sont conservés en binaire dans IndexedDB (`warlike-heart-local-avatar`) **sur cet appareil uniquement**, dans la limite de 30 Mo. Au prochain rechargement du site, la visionneuse recharge la copie locale avant de signaler qu'elle est prête. Le fichier ne part pas automatiquement vers Cloudflare et n'est pas rendu public. L'Atelier propose « Effacer la copie locale de cet appareil » ; cela ne supprime pas le GLB officiel partagé dans R2.

**Distinction importante :** un avatar GLB publié via « Publier l'avatar 3D officiel » est disponible dans Cloudflare R2 à toute personne qui ouvre Espace 3D, sur tous les appareils. Un GLB importé via « Importer un modèle 3D GLB » reste privé à ce navigateur, même après rechargement. Si IndexedDB est bloqué, en navigation privée ou nettoyé, la persistance locale n'est pas garantie ; l'interface avertit en cas d'échec d'enregistrement. La copie IndexedDB ne remplace pas une sauvegarde maîtresse du modèle.

### Correction de cadrage automatique GLB — 1.6.4

Le calcul de cadrage du visualiseur 3D ne repose plus sur une distance de caméra fixe. Le GLB est recentré selon sa boîte englobante et son échelle ; la caméra ajuste sa distance à la hauteur, à la largeur, à la profondeur et au ratio largeur/hauteur de la fenêtre. Le bouton « En pied » cadre toute la géométrie, « Visage » zoome sur la partie supérieure sans supposer un rig facial, et « Recentrer » revient au cadrage complet. Le cadrage est réévalué quand on passe du portrait d'accueil à l'Espace 3D ou quand la taille du canvas change. Tests géométriques ajoutés. La validation visuelle avec le vrai modèle et plusieurs appareils reste à effectuer.


## État de production vérifié — 11 novembre 2026

- Cloudflare Pages sert le commit de production `3532a762dae82100995e49e886cc766a6ac21d53` au moment du contrôle. Les fonctions Pages de Heart sont actives.
- `GET /api/chat` répond `aiConfigured:false`. Les secrets OpenAI requis ne sont pas configurés; le chat distant n'est donc pas prêt.
- `GET /api/account` répond `available:true, connected:false`. La session Heart est configurée et le service binding `WARLIKE_SERVER` est présent.
- `GET /api/server-status` confirme la santé de l'API WarLike Server. Un code PKCE de test invalide a été refusé en HTTP 401 par l'échange. Ce contrôle ne remplace pas une association réelle avec consentement d'un utilisateur.
- Les tests automatisés locaux passent (79/79). Les parcours navigateur réel, IA distante, compte réel et matériel Raspberry Pi ne sont pas validés dans cette session.

Voir [DEPLOIEMENT.md](DEPLOIEMENT.md) pour les étapes de mise en service et les contrôles à reprendre.


## Version v2.0.0-rc.1 — Préversion

Cette préversion établit le versionnement explicite de HEART et conserve les modules cognitifs et agentiques existants. Voir [CHANGELOG.md](CHANGELOG.md) et [version.json](version.json). La mise en production et les connexions externes ne sont pas certifiées par ce numéro.


## Version v2.0.0-rc.2 — Préversion

Espace agent : prévisualisation des missions, suivi des objectifs, inventaire des applications et diagnostic du routage IA. Aucune exécution autonome ni certification de production.


## Version v2.0.0-rc.3 — Préversion

Cycle R08 : intégration progressive de l’apprentissage supervisé, des initiatives, du journal et des objectifs. Voir les PR et leur état pour les fonctionnalités effectivement intégrées. Cette version ne certifie pas la production.


## Version v2.0.0-rc.4 — Préversion

Correction de la palette locale HEART et suppression du numéro obsolète dans le nouveau message d’accueil. Les conversations enregistrées restent intactes. Déploiement non certifié.


## Version v2.0.0-rc.5 — Préversion

Cycle R08 : exécution interne confirmée, historique optionnel et préparation depuis le chat. La disponibilité dépend des PR fusionnées, de la migration D1 et du déploiement vérifié. Aucun contrôle externe ni autonomie certifiée.


## Version v2.0.0-rc.6 — Préversion

Cycle R08.21–R08.25 : planification IA, transfert modifiable, synthèse locale et vérification du contrat MCP. Disponibilité après fusion des PR correspondantes et déploiement vérifié. Aucun contrôle externe autonome certifié.


## Version v2.0.0-rc.7 — Préversion

Cycle R09 : contexte cognitif, recherche classée, synthèse IA, inspection MCP, suivi des commandes, brouillons de reprise et notifications consultables. Fusion des PR correspondantes et certification réelle nécessaires. Le statut stable reste bloqué tant que les parcours navigateur, fournisseurs IA, D1 et MCP n'ont pas été vérifiés sur le déploiement.


## Version v2.0.0-rc.8 — Préversion

Cycle R11 : orchestration interne par vagues, références partagées, critique déterministe des résultats et propositions complémentaires. Les fonctionnalités dépendent de la fusion des PR correspondantes. Certification réelle et intégration complète du contexte partagé restent nécessaires.


## Version v2.0.0-rc.9 — Préversion

Cycle R13 : interface de raisonnement multisource, examen des divergences, critique IA avec consentement et apprentissage supervisé depuis les missions enregistrées. Fusion des PR dépendantes et certification navigateur nécessaires. Aucun entraînement automatique du modèle.


## Version v2.0.0-rc.10 — Préversion

Cycle R15 : registre GitHub autorisé, inspection des PR ouvertes et workflows récents, recommandations par SHA et tableau de bord. Configuration serveur HEART_GITHUB_TOKEN et HEART_GITHUB_REPOS, activation du connecteur GitHub et permission github.repo.inspect/read requises. Fusion des PR correspondantes avant utilisation. Aucun droit de fusion ou d'écriture ajouté, aucune certification réelle annoncée.


## Version v2.0.0-rc.11 — Préversion

Cycle R16/R17 : diagnostics CI, inventaire et comparaison de commits, lecture de fichiers explicitement sélectionnés, revue d'extraits de logs et propositions IA de remplacement de texte. Le Coding Workspace nécessite les PR R17 correspondantes. Ne jamais soumettre de secrets au fournisseur IA. Les propositions ne sont ni appliquées ni testées automatiquement. Certification réelle encore nécessaire.


## Version v2.0.0-rc.12 — Préversion

R19 : stockage D1 des opérations Git (migration 0010 à appliquer), approbations expirantes, adaptateurs de branche et de PR en brouillon, gestionnaire de préparation. Les écritures distantes ne sont pas exposées par l'API de cette version : certification et orchestration atomique requises avant activation. Le code proposé reste dans le navigateur et n'est pas persisté.


## Version v2.0.0-rc.13 — Préversion

R20 : orchestration d'opérations Git approuvées, API propriétaire, rapprochement distant en lecture seule et consultation des CI du commit publié. L'exécution exige la migration 0010, un connecteur autorisé, les variables d'écriture séparées et HEART_GITHUB_EXECUTION_CERTIFIED=true. Ne pas activer avant certification réelle sur un dépôt de test. Aucune fusion automatique.


## Version v2.0.0-rc.14 — Préversion

R21 : propositions IA multifichiers, vérification distante des diffs, analyse lexicale des dépendances et planification des tests isolés. Les propositions multifichiers sont uniquement des prévisualisations ; aucun exécuteur multifichier ni sandbox de tests n'est activé. Récupération de l'API R20 manquante dans main.


## Version v2.0.0-rc.15 — Préversion

R22 : registre de spécialistes, prévisualisation des collaborations et dépendances, décomposition des objectifs explicites et préparation de reprise depuis les résultats D1. Agent Command Center intégré. Les missions internes restent limitées à cinq tâches de lecture, deux en parallèle. Les rôles consultatifs ne disposent pas de nouvelles permissions. La reprise ne restaure pas les requêtes ni les résultats précédents.


## Version v2.0.0-rc.16

Le chat propose un modèle Qwen 2.5 local via WebLLM 0.2.79 dans un worker. Choisir un modèle puis « Charger le modèle local » autorise le téléchargement des poids et du runtime. Le cache dépend du navigateur ; le fonctionnement intégral hors ligne n'est pas certifié. WebGPU en HTTPS et une mémoire GPU suffisante sont nécessaires. Les modèles disponibles sont 1,5B et 3B, pas un modèle entraîné par WarLike.

Le mode local ne transmet pas le chat au serveur IA. Le service distant et le mode à règles restent des choix explicites, sans repli automatique. La mémoire locale facultative alimente le contexte récent et les connaissances approuvées ; la mémoire D1 n'est pas automatiquement récupérée dans ce mode.

Les corrections validées alimentent des exemples de contexte, sans fine-tuning des poids. La récupération de connaissances reste lexicale. Le budget de 3 200 octets UTF-8 laisse de la place aux délimiteurs et aux 512 tokens de réponse dans une fenêtre de 4 096 tokens ; l'interface signale la réduction de l'historique.

Tests du runtime simulé, du contexte, des connaissances et des corrections : `node --test tests/*.test.mjs`. La génération GPU réelle et les huit P0 doivent être évalués avec `docs/LOCAL_MODEL_VALIDATION.md` avant toute déclaration de maturité.


## Version v2.0.0-rc.17

Le lot R24 harmonise la personnalité locale/distante : tutoiement, réponses directes et réduction des répétitions. Des indications bornées aident les reformulations, continuations et corrections. La génération reste produite par le modèle.

Les souvenirs anciens sont sélectionnés selon leur pertinence lexicale. Une option séparée autorise la lecture de la mémoire cognitive du compte pour le modèle local, via les contrôles d'accès existants. Ces extraits ne sont pas transmis à un fournisseur IA distant dans ce mode et ne sont pas stockés dans la bibliothèque locale. La fenêtre du modèle reste bornée.

Mon compte → Cerveau regroupe moteur, chargement et comparaison Qwen 1,5B/3B. Le comparateur utilise cinq cas synthétiques identiques et exporte les réponses, durées et appréciations humaines. Aucun score de qualité ni classement automatique. Les poids peuvent être téléchargés ; les conversations personnelles sont exclues de cet essai.

La conversation dispose d'une barre compacte et d'une saisie en bas. Chaque réponse permet d'ouvrir « Corriger et enseigner » ; seule l'approbation du formulaire enregistre un exemple. Un message reste dans le champ lorsqu'il faut d'abord charger un modèle.

Les tests simulés vérifient le câblage et la confidentialité, pas la qualité réelle de Qwen. L'inférence GPU, la qualité linguistique et le raisonnement restent à évaluer sur le matériel cible. Voir docs/LOCAL_MODEL_VALIDATION.md.


## Version v2.0.0-rc.18

R25 ajoute les outils natifs au chat, sans chargement Qwen : opérations rationnelles exactes (affichage arrondi à dix décimales si nécessaire), pourcentages, budgets en euros, conversions à dimensions compatibles, contraintes numériques et preuves propositionnelles sur faits fournis. Aucun taux de change distant. Exemples et syntaxe dans Mon compte → Cerveau. La logique distingue inconnu, réfuté et contradictoire. Elle ne prétend pas comprendre tout problème formulé librement.

La fenêtre visible conserve 100 messages ; les messages retirés alimentent une archive extractive de 160 extraits au maximum, 400 caractères chacun et 80 Ko au total. Les coupes sont signalées. `/résumé` reprend les derniers sujets, `/rappel sujet` retrouve des extraits. L’archive se conserve entre visites seulement avec la mémoire locale activée, suit l’export/import et la sauvegarde Cloud manuelle (limite globale existante de 190 Ko). Elle est effacée avec la conversation ou la désactivation de la mémoire. Un extrait de conversation, notamment une ancienne réponse générée, n’est jamais un fait approuvé.

La recherche par mots reste disponible. Le chargement explicite du modèle sémantique MiniLM multilingue utilise Transformers.js 2.17.2, ONNX/WASM sur CPU, modèle à révision fixe. Téléchargements publics depuis Hugging Face et jsDelivr ; aucun texte n’est envoyé à un service d’inférence. Jusqu’à 1 200 extraits approuvés ou conversationnels sont indexés, vecteurs en mémoire vive seulement ; arrêter vide l’index, les poids publics peuvent rester en cache. Le chargement et la première indexation peuvent être longs. La similarité est un critère de récupération, jamais une preuve de vérité.

Les réponses locales et distantes passent des contrôles partiels observables, avec au plus une tentative de réparation. Le rapport sous la réponse précise le périmètre ; les faits généraux, le raisonnement libre et la qualité linguistique ne sont pas certifiés. La certification exportable teste des cas fixes natifs, la récupération et le câblage de réparation. Le cas de paraphrase sémantique exige le modèle sémantique chargé ; sinon il est marqué non exécuté. Voir `docs/R25_VALIDATION.md`.

## Sécurité et dépendances — 2.0.0-rc.18

Les versions historiques ci-dessus parlent de Three.js « via CDN » : ce n'est plus le cas.

- **Politique de sécurité** (`_headers`) : sur les pages, seul le code de ce dépôt s'exécute et le navigateur ne parle qu'à ce site (`/api/*`). Les scripts écrits dans `index.html`, `novelas.html` et `loveland/index.html` sont autorisés par leur empreinte ; `tests/policy.test.mjs` la recalcule et donne la valeur à reporter quand l'un d'eux change.
- **Three.js 0.160.1** est rangé dans `vendor/three` (licence MIT, `THIRD_PARTY_NOTICES.md`) : l'avatar 3D et LoveLand s'ouvrent sans appel à jsDelivr.
- **Exception voulue** : les deux workers d'IA locale (`lib/semantic-worker.mjs`, `lib/local-model-worker.mjs`) ne démarrent que si tu les charges ; ils téléchargent alors leur moteur depuis jsDelivr et leur modèle depuis Hugging Face. Ils sont servis sans la politique des pages, sinon ces téléchargements seraient refusés.
- La version est déclarée dans `version.json` et `package.json` ; un test vérifie qu'elles sont identiques.
- Le test navigateur (`tests/local-chat.browser.cjs`) sert désormais le site avec cette politique.
- Les règles du dépôt sont dans `AGENTS.md`.
