# Design

Thème : **console de commandement Hearts of Iron IV** — gunmetal sombre, laiton/or, carte d'état-major sépia en arrière-plan, typographie propagande 1930-40.

## Color

Palette OKLCH-pensée, exprimée en hex pour compat `file://`. Dark par défaut (et unique mode).

### Surfaces (gunmetal)
- `--bg`        `#0e1116` — fond le plus profond (sous la carte)
- `--bg-2`      `#141821` — fond de page
- `--panel`     `#1a1f29` — panneau / dossier
- `--panel-2`   `#222936` — panneau surélevé, en-têtes de tableau
- `--panel-3`   `#2b3340` — survol / actif
- `--rivet`     `#0a0d12` — creux, ombres internes, rainures

### Bordures & métal
- `--border`    `#333c49`
- `--border-2`  `#475263`
- `--steel`     `#5c6675` (filet métal clair)

### Laiton / or (accent primaire — actions, sélection, cadres)
- `--brass`     `#b8924a`
- `--brass-2`   `#d9b46a` (clair, bord biseauté)
- `--brass-3`   `#8a6a2e` (sombre, ombre du biseau)
- `--gold-text` `#e3c277` (texte accent sur sombre)

### Texte (contraste AA vérifié sur `--panel`)
- `--text`      `#e9e4d6` — corps (≈ 12:1)
- `--text-2`    `#b3ad9a` — secondaire (≈ 6:1)
- `--text-3`    `#82806f` — tertiaire/muted (large/UI only)

### Sémantique d'état + idéologies (code couleur du jeu)
- `--success / green`  `#8fa84e` (forces, largeur méta OK)
- `--danger / red`     `#c4493a` (faiblesses, communisme)
- `--warning / amber`  `#d9963a` (pièges, proche-méta)
- `--info / blue`      `#4f86bb` (conseils, démocratie)
- Idéologies : `fascism` `#a86b4a` (brun-rouge) · `communism` `#c4493a` · `democracy` `#4f86bb` · `neutral` `#9aa0a8`

### Stratégie couleur
**Committed** : le gunmetal + le laiton portent toute l'identité ; les couleurs d'état/idéologie sont parcimonieuses et fonctionnelles. Accent = laiton uniquement (actions primaires, sélection, cadres, focus).

## Typography

Webfonts Google + repli système complet (offline-safe).

- `--font-display` : **"Oswald"** (condensé, 500-700) → titres de section, en-têtes, libellés de barre, nav, boutons, en-têtes de tableau. ALL-CAPS + letter-spacing léger = affiche de propagande.
- `--font-slab` : **"Zilla Slab"** (700-900) → wordmark de marque + H1 hero/pays (écho du logo *Ironmonger Black* de HOI4).
- `--font-stamp` : **"Special Elite"** → tampons, badges, eyebrows-tampons (« CONFIDENTIEL », phase), petites touches uniquement.
- `--font-body` : **"Inter"** (system-ui fallback) → corps de texte, descriptions, lecture longue.
- `--font-mono` : **"JetBrains Mono"**, Consolas → stats, chiffres, pills, données.

Échelle : H1 hero `clamp(2.4rem, 5vw, 4rem)`. Reste en rem fixes (registre produit). Display letter-spacing ≥ -0.01em ; jamais en dessous de -0.04em. `text-wrap: balance` sur titres.

## Texture & materials
- Fond de page : carte d'état-major sépia (radial + repeating-linear très subtils) + grain.
- Panneaux : dégradé vertical léger + ombre interne (`--rivet`) = tôle.
- Rivets : pseudo-éléments `radial-gradient` aux coins des panneaux/barre clés.
- Cadres laiton : double bordure (sombre + clair) façon biseau, sur en-têtes, barre, drapeaux.

## Components
- **Barre de commandement** (topbar) : bande gunmetal, wordmark slab, « jauges » de navigation type ressources, recherche, switch Vanilla/R56.
- **Panneau-dossier** (`.panel`, `.card`) : tôle rivetée, en-tête à filet laiton.
- **Étapes/ordres** (`.step`) : numéro en pastille laiton biseautée.
- **Badges-tampons** : Special Elite, légère rotation, bord encré.
- États requis sur tout interactif : default / hover / focus-visible (liseré or) / active / disabled / selected.

## Motion
- 150-220 ms, ease-out (quart/expo). Survols panneaux : translateY + lueur de bord laiton.
- Entrée d'accueil : stagger léger des cartes pays (révèle un défaut déjà visible).
- `prefers-reduced-motion` : fondu/instantané partout.

## Layout
- Largeur max contenu 1180px ; prose ≤ 70ch.
- Pages pays/guides : sommaire collant 220px + contenu (collapse < 900px).
- Grilles responsives sans breakpoints quand possible (`auto-fit minmax`).
- z-index sémantique : carte(0) < sticky(50) < dropdown(100) < modal(1000) < toast(1100).
