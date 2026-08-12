# Ce qu'il te reste à faire

Cette liste couvre tout ce qui manque pour que le site soit complet et en
ligne. Tu n'as pas besoin de savoir lire du code — chaque étape est
expliquée simplement, avec les sites où aller et quoi cliquer. Coche au fur
et à mesure. Fais les points dans l'ordre (1 → 2 → 3 → 4).

---

## 1. Les 9 liens TikTok — ✅ fait

Les 9 liens que tu m'as donnés sont déjà en place dans `script.js`. Rien à
faire ici.

- [x] 1 — Monaco vs Marseille
- [x] 2 — Angers vs Marseille
- [x] 3 — Marseille vs Lens
- [x] 4 — Marseille vs Lyon
- [x] 5 — Toulouse vs Marseille
- [x] 6 — Marseille vs Auxerre
- [x] 7 — Marseille vs Metz
- [x] 8 — Le Havre vs Marseille
- [x] 9 — Marseille vs Rennes

**Comment vérifier :** ouvre le site, clique sur chaque carte — elle doit
s'ouvrir dans un nouvel onglet directement sur la bonne vidéo.

---

## 2. Le logo (fond transparent)

**C'est quoi :** la version finale de ton logo — juste le disque rouge avec
le "SF" blanc, sans le carré noir du fichier actuel.

**Si tu ne le fais pas :** le site affiche un rond rouge uni à la place (pas
moche, mais générique) partout où le logo apparaît.

**Étapes :**
- [ ] Si tu as déjà un fichier à fond transparent, passe direct à la dernière étape.
- [ ] Sinon : va sur remove.bg, dépose ton JPG actuel, télécharge le résultat
  en PNG. Vérifie que seul le fond noir a disparu et que le rond rouge + le
  "SF" sont intacts.
- [ ] Renomme le fichier exactement `logo.png`.
- [ ] Dépose-le dans le dossier `assets/logo/` du site (remplace le fichier
  s'il en existe déjà un du même nom).

**Fichier concerné :** `assets/logo/logo.png` (aucun code à toucher, juste
déposer le fichier au bon endroit avec le bon nom).

**Comment vérifier :** ouvre le site — le rond rouge uni doit être remplacé
par ton vrai logo, sans carré noir ni bordure, dans le bandeau du haut et
sur la page d'accueil.

---

## 3. Les 10 écussons de clubs

**C'est quoi :** le logo officiel de chaque club, pour que chaque carte
affiche les bons blasons au lieu d'initiales.

**Si tu ne le fais pas :** les cartes affichent un petit rond avec les
initiales du club (ex. "MON" pour Monaco) — lisible mais moins pro.

**Étapes (à répéter pour chacun des 10 clubs) :**
1. Cherche sur le site officiel du club (page "presse"/"médias") ou sur sa
   page Wikipédia française — l'écusson y est presque toujours disponible en
   PNG ou SVG à fond transparent.
2. Télécharge en bonne résolution (au moins 200×200 pixels), fond
   transparent si possible.
3. Renomme exactement comme dans le tableau (minuscules, tirets).
4. Dépose dans le dossier `assets/crests/`.

- [ ] Olympique de Marseille → `om.png`
- [ ] Monaco → `monaco.png`
- [ ] Angers → `angers.png`
- [ ] Lens → `lens.png`
- [ ] Lyon → `lyon.png`
- [ ] Toulouse → `toulouse.png`
- [ ] Auxerre → `auxerre.png`
- [ ] Metz → `metz.png`
- [ ] Le Havre → `le-havre.png`
- [ ] Rennes → `rennes.png`

(Si tu ne trouves certains écussons qu'en `.svg`, ça marche aussi — dis-le
à Claude pour ajuster le nom de fichier dans le code.)

**Comment vérifier :** section "Collaborations" du site — chaque carte doit
montrer les deux vrais écussons du match au lieu des initiales.

---

## 4. Mise en ligne sur Netlify

### 4.1 Créer le dépôt GitHub

**C'est quoi :** un espace en ligne qui contient tous les fichiers du site,
que Netlify va lire pour le publier.

**Si tu ne le fais pas :** impossible de connecter le site à Netlify de
cette façon.

**Étapes :**
- [ ] Va sur **github.com**, crée un compte si besoin (bouton "Sign up").
- [ ] Une fois connecté, clique le **"+"** en haut à droite → **"New repository"**.
- [ ] Donne un nom (ex. `star-football-portfolio`), Public ou Private (les
  deux marchent avec Netlify), ne coche aucune case d'initialisation,
  clique **"Create repository"**.
- [ ] Sur la page qui s'affiche, clique le lien **"uploading an existing file"**.
- [ ] Glisse TOUT le contenu du dossier du site (`index.html`, `style.css`,
  `script.js`, `TODO.md`, tout le dossier `assets/`) dans la zone — glisse
  le *contenu* du dossier, pas le dossier lui-même.
- [ ] En bas de page, clique **"Commit changes"**.

**Comment vérifier :** la page du dépôt GitHub liste bien `index.html`,
`style.css`, `script.js`, `assets/`.

### 4.2 Connecter Netlify et publier

**C'est quoi :** Netlify lit le dépôt GitHub et publie le site à une adresse
en ligne, accessible par n'importe qui.

**Si tu ne le fais pas :** le site reste uniquement sur ton ordinateur, et le
formulaire de contact ne fonctionnera jamais (il a besoin d'être hébergé sur
Netlify pour marcher — ça ne marche ni en local, ni sur un autre hébergeur).

**Étapes :**
- [ ] Va sur **netlify.com**, clique **"Sign up"** → **"Sign up with GitHub"**
  (relie directement les deux comptes).
- [ ] Clique **"Add new site"** → **"Import an existing project"**.
- [ ] Choisis **"Deploy with GitHub"**, autorise l'accès si demandé.
- [ ] Sélectionne ton dépôt (`star-football-portfolio`).
- [ ] Laisse **"Build command"** VIDE. Mets **"Publish directory"** à `/`
  (juste une barre oblique). Clique **"Deploy site"**.
- [ ] Attends 1-2 minutes — une adresse type `nom-au-hasard-1234.netlify.app`
  apparaît.

**Comment vérifier :** ouvre cette adresse dans ton navigateur — tu dois
voir ton site, exactement comme en local.

*(Optionnel, plus tard)* : dans "Site settings" → "Domain management", tu
peux remplacer l'adresse au hasard par un nom plus lisible, gratuitement, ou
brancher un nom de domaine que tu achètes ailleurs.

### 4.3 Vérifier que le formulaire de contact fonctionne

**C'est quoi :** confirmer que les messages envoyés depuis le site
t'arrivent bien.

**Si tu ne le fais pas :** tu ne sauras jamais si un club t'a contacté via
le formulaire.

**Étapes :**
- [ ] Sur ton site en ligne (l'adresse netlify.app), va dans la section
  contact, remplis le formulaire avec des infos de test, envoie.
- [ ] Sur netlify.com, ouvre ton site → onglet **"Forms"** dans le menu de
  gauche.
- [ ] Ta soumission de test doit apparaître en quelques secondes.
- [ ] Toujours dans "Forms", active une notification par email (sinon il
  faut penser à revenir checker le dashboard régulièrement).

**Comment vérifier :** tu reçois une notification par email OU tu vois la
soumission de test dans le dashboard Netlify.

---

## Une fois tout coché

Le site est complet et en ligne. Tu peux envoyer l'adresse
`....netlify.app` (ou ton nom de domaine si tu en as branché un) par
DM ou par mail aux clubs.
