# Product

## Register

product

## Users

Joueurs de *Hearts of Iron IV* (vanilla + mod Road to 56), du débutant qui découvre une nation au vétéran qui vérifie un template ou un ordre de focus. Ils consultent le guide **en deuxième écran, manette/souris dans l'autre main**, souvent en pleine partie : ils veulent une réponse exacte et rapide (quoi rechercher, quel template, quel ordre de construction), pas un article à lire en entier. Public francophone.

## Product Purpose

Guide stratégique non officiel, statique et 100 % data-driven, pour maîtriser HOI4 nation par nation. Il existe parce que l'information méta est éparpillée (wikis, vidéos, Reddit) et rarement à jour ou en français. Succès = le joueur trouve la bonne info en < 15 s et l'applique dans sa partie en cours, en se sentant *dans* l'univers du jeu.

## Brand Personality

Martial, autoritaire, immersif. Trois mots : **état-major, mécanique, tranchant.** Le ton des libellés évoque les ordres de mission et les bulletins de guerre (« ORDRE DES FOCUS », « SITUATION DE DÉPART », « CONFIDENTIEL »), sans glorifier l'idéologie : on documente une mécanique de jeu. L'interface doit donner la sensation d'ouvrir la console de commandement de HOI4.

## Anti-references

- Wiki générique / MediaWiki : mur de texte gris sur blanc, aucune identité.
- SaaS « cream + une teinte » : trop propre, hors-univers.
- Glassmorphisme / néon / gamer-RGB : ce n'est pas un jeu moderne sci-fi, c'est 1939-45.
- Reconstitution douteuse : aucun symbole idéologique réel mis en valeur ; le code couleur reste celui du jeu (factions/idéologies), pas de l'iconographie historique sensible.

## Design Principles

1. **Réplique de console de commandement.** Skeuomorphisme assumé et demandé : barre de commandement type ressources, panneaux gunmetal rivetés, cadres laiton. La familiarité avec l'UI HOI4 est une fonctionnalité, pas un défaut — on déroge volontairement au principe « l'outil disparaît ».
2. **L'immersion ne tue jamais la lisibilité.** Décor riche sur les zones vitrines (accueil, en-têtes, barre, outils) ; corps des guides net, contrasté, confortable en lecture longue et en second écran sombre.
3. **Data-driven, une seule source de vérité.** Tout le contenu vit dans `data.js`. Le thème est purement présentation : on ne duplique jamais de contenu dans le markup.
4. **Réponse en un coup d'œil.** Sommaire collant, scroll-spy, recherche globale, codes couleur d'idéologie : l'utilisateur scanne, il ne lit pas.
5. **Tranchant, pas chargé.** L'ornement sert la hiérarchie (titres, états, sections). Quand la texture nuit à la lecture, elle recule.

## Accessibility & Inclusion

- Cible **WCAG 2.1 AA** : corps de texte ≥ 4.5:1 même sur fond gunmetal texturé ; états focus visibles (liseré or) ; cibles tactiles ≥ 40px.
- `prefers-reduced-motion` respecté : toute animation a une alternative fondu/instantané.
- Code couleur d'idéologie toujours doublé d'un libellé texte (jamais la couleur seule).
- Polices web avec repli système complet : le site reste lisible hors-ligne / si les webfonts échouent.
