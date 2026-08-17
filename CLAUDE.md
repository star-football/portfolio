# CLAUDE.md

Instructions pour travailler sur ce projet.

## 1. Contexte

Portfolio one-page statique pour **Star.Football**, créateur de contenu football au format court (TikTok/Reels). Objectif : démarcher des clubs de football professionnels à l'international par DM/email — le site doit convaincre en quelques secondes, y compris sur mobile.

La collaboration active avec l'**Olympique de Marseille** (posts sur le compte TikTok officiel du club) est la pièce maîtresse du site et occupe un bloc dédié, mis en avant au-dessus de la grille de vidéos.

Le site est **entièrement en anglais, sans aucune exception** — copy, labels de formulaire, messages d'erreur, tout (`<html lang="en">`).

Stack : HTML/CSS/JS statique (`index.html`, `style.css`, `script.js`), aucun framework, aucune étape de build. Formulaire de contact géré par Netlify Forms (ne fonctionne qu'une fois le site déployé sur Netlify).

## 2. Identité visuelle

**Palette** — strictement rouge / blanc / noir, aucune autre couleur. Définie dans `:root` (`style.css`) :
- `--color-red: #FF4438` — accent uniquement (liens, hover, compteurs, focus)
- `--color-ink: #161616` / `--color-ink-soft: #5C5C5C` — texte
- `--color-bg: #FFFFFF` / `--color-bg-off: #F7F5F1` — fonds
- `--color-border: rgba(22, 22, 22, 0.12)` — bordures (déclinaison du noir)

**Polices** — 3 familles Google Fonts chargées (`--font-display`, `--font-body`/`--font-title`, `--font-accent`), un rôle fixe par section :
- **Hero (About)** : `--font-display` = "Big Shoulders Display" (800/900) pour le nom "Star.Football" (h1) ; `--font-body` = "Archivo" pour le sous-titre et le paragraphe.
- **Collaborations** : `--font-title` réservée aux deux titres les plus imposants de la section — "Collaborations" (`.collabs__heading`) et le nom du club (`.collabs__club-name`). Actuellement = "Archivo" (même famille qu'`--font-body`, chargée séparément via des axes variables `wght`/`wdth` distincts : `font-weight: var(--font-title-weight)` = 900, `font-stretch: var(--font-title-stretch)` = 62% — condensée et noire, pas la même instance que le corps de texte). En comparaison A/B avec Anton — voir le commentaire au-dessus de `--font-title` dans `style.css` pour basculer les deux titres en une seule modification. `--font-accent` = "Montserrat" (900) pour tout le reste de ce qui doit dominer visuellement — les deux stats du bloc OM, "6.2M", le VS, les compteurs de vues des cartes. Les libellés secondaires (labels des stats, "followers", "views") restent en `--font-body` (Archivo, instance normale).
  - **"THE VIDEOS — 2025/2026" garde sa police d'origine (`--font-body`, Archivo normale)** — ne jamais la faire basculer sur `--font-accent` ni `--font-title`, même si d'autres éléments de la section changent de police.
- **Contact** : `--font-display` pour le titre "Let's work together.", l'intertitre "Inquiries:" et le bouton "Send" ; `--font-body` pour les champs et le texte courant.

## 3. Hiérarchie des tailles

- Sur chaque carte vidéo, le **compteur de vues domine** : `.video-card__views-number` (`clamp(1.75rem, 1.2rem + 2vw, 2.5rem)`, 900, rouge) est le plus gros élément de la carte.
- Le **VS reste secondaire par rapport aux écussons** : `.video-card__vs` (`clamp(1.25rem, 1rem + 0.8vw, 1.5rem)`) est nettement plus petit que les écussons de 96px qui l'encadrent, et resserré contre eux.
- Dans le bloc OM, **"6.2M" est plus gros que "followers"** : `.collabs__followers .stat` est à `1.8em` (~1.8× le texte du paragraphe parent), en rouge et en gras — "followers" reste au corps de texte normal.
- Les deux stats animées du bloc OM (`.collabs__stat-number`, 15.2M / 1.7M) partagent exactement la même taille que les compteurs de vues des cartes (même `clamp`) — c'est le même niveau hiérarchique de "gros chiffre rouge" répété à deux endroits du site.

## 4. Règles des écussons

- Fichiers **PNG à fond transparent**, dans `assets/crests/`, noms figés : `om.png`, `monaco.png`, `angers.png`, `lens.png`, `lyon.png`, `toulouse.png`, `auxerre.png`, `metz.png`, `le-havre.png`, `rennes.png`.
- **Aucun fond ni cercle derrière les écussons** : `.crest` n'a ni `background` ni `border`, l'écusson est posé directement sur le blanc. Seul `.crest--featured` (le grand écusson OM du bloc mis en avant) garde une bordure fine neutre + coins arrondis — exception volontaire propre à ce bloc, pas la règle générale.
- Les **écussons de forme verticale/étroite sont agrandis** pour compenser une surface perçue plus faible que les écussons ronds, via des règles CSS ciblées par nom de fichier (`.crest__img[src$="..."]`) : 85% pour Angers/Lyon/Auxerre/Le Havre/Rennes, 87% pour Monaco, 88% pour Metz/Lens, contre 76% pour les écussons ronds (OM, Toulouse). Ne jamais revenir à un pourcentage uniforme unique : les écussons n'ont pas tous la même proportion de contenu utile dans leur cadre.
- Si une image ne charge pas, un fallback avec les initiales du club s'affiche automatiquement (`.crest__fallback`) — jamais d'icône d'image cassée.

## 5. Animations

- Seules les **deux stats du bloc OM** (`data-count-to="15200000"` = 15.2M Total views, `data-count-to="1700000"` = 1.7M Avg per video) sont animées en compteur, via `setupStatCounters()` dans `script.js`.
- **Jamais** sur les 9 compteurs de vues des cartes vidéo, **jamais** sur le "6.2M" de `.collabs__followers` — ces éléments n'ont pas d'attribut `data-count-to`, c'est ce qui les exclut du script (le sélecteur est `.collabs__stat-number[data-count-to]`).
- Déclenchement une seule fois au scroll (`IntersectionObserver`, seuil 0.15), easing `easeInOutQuint`, durée 1200ms. Respecte `prefers-reduced-motion` : la valeur finale s'affiche directement, sans animation, si l'utilisateur l'a désactivée.
- Le **reveal du hero** (`.hero.reveal-group`) est un cas à part : il utilise une animation `@keyframes` (`hero-reveal`) et non une `transition` CSS, déclenchée dès que `document.fonts.ready` est résolu (avec un timeout de secours de 2000ms pour ne jamais bloquer l'affichage). Les `transitions` classiques se sont révélées peu fiables pour le hero car il est déjà dans le viewport au chargement — il n'y a pas de scroll pour déclencher un `IntersectionObserver` de façon fiable.
- **Tous les autres `.reveal-group`** de la page (hors hero) utilisent le mécanisme `IntersectionObserver` + `transition` CSS classique (scroll-triggered), pas les `@keyframes`. Ne jamais uniformiser ces deux mécanismes : l'exception hero est volontaire et documentée dans `style.css`.

## 6. À ne pas faire

- N'invente aucun chiffre ni contenu que je n'ai pas fourni (vues, followers, texte, URLs).
- N'ajoute aucune couleur en dehors des variables déjà définies dans `:root` (`--color-red`, `--color-ink`, `--color-ink-soft`, `--color-bg`, `--color-bg-off`, `--color-border`).
- N'ajoute aucune section au site au-delà des trois existantes (About, Collaborations, Contact) sans demande explicite.
- N'installe aucune dépendance (librairie, framework, outil de build) sans me demander d'abord — le site reste volontairement statique et sans build step.
- Ne modifie jamais les fichiers images eux-mêmes (logo, écussons) — seuls le CSS et le HTML peuvent ajuster leur affichage (taille, recadrage, fallback) ; les fichiers sources restent tels que je les fournis.

## 7. Hero pitch background

- Le fond terrain derrière le logo du hero est entièrement contenu entre les commentaires `/* === HERO PITCH BACKGROUND — START === */` et `/* === END === */` dans `style.css` — supprimer ce bloc suffit à retirer complètement la fonctionnalité.
- `.hero-pitch-anchor` (le `<span>` qui entoure `.logo-mark--hero` dans `index.html`) est un wrapper inerte, nécessaire pour échapper à l'`overflow: hidden` du logo (`.logo-mark, .crest`) : sans lui, le pseudo-élément du fond serait rogné par le clipping circulaire du logo au lieu de s'étendre autour. S'il reste dans le HTML après suppression du bloc CSS, il n'a aucun effet visuel par défaut.
- `line-height: 0` sur `.hero-pitch-anchor` corrige le bug classique de l'espace fantôme sous les éléments `inline-block` : ce wrapper est `inline-block` et contient un enfant `inline-flex`, ce qui insérait un espace lié aux métriques de police uniquement en dessous du logo, décalant vers le bas le centrage vertical du pseudo-élément (et donc du cercle central du terrain). Ne jamais retirer cette ligne sans revérifier que le cercle reste concentrique au logo.
- `terrain.png` (`assets/bg/terrain.png`) fait exactement 7680×2554px — `aspect-ratio` et les points d'arrêt en pourcentage des `mask-image` du bloc en dépendent directement. Si l'image est remplacée par une version à un autre ratio ou une autre taille de cercle, `aspect-ratio` et les stops des masques doivent être recalculés en conséquence, pas seulement `width`.
- L'animation d'entrée du terrain (`@keyframes hero-pitch-reveal`) est déclenchée par la même classe `.is-visible` que le reveal du hero — ajoutée par `setupHeroReveal()` sur `.logo-mark--hero`, qui porte déjà `.reveal` — via un sélecteur `:has()`, sans JS supplémentaire. Ne jamais la piloter par une `transition` CSS ni un second minuteur : cohérent avec la règle déjà posée en section 5, les `transitions` classiques ne sont pas fiables dans le hero.
