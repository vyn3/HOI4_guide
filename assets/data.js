/* ============================================================
   HOI4 — Guide Stratégique — Données
   Version cible : patch 1.19 « Thunder at our Gates » (juin 2026)
   Contexte : tous les DLC, jeu de base (vanilla, sans mod)
   Toutes les données sont éditables ici sans toucher au reste.
   ============================================================ */

window.HOI4 = {
  meta: {
    patch: "1.19 « Thunder at our Gates »",
    dlc: "Tous les DLC",
    updated: "Juin 2026",
    note: "Méta des templates stable depuis No Step Back ; ajouts 1.19 : ligne Regimental Support, QG d'armée, élections démocratiques, nerfs de doctrines."
  },

  /* Ordre d'affichage des pays sur l'accueil */
  order: ["allemagne", "urss", "usa", "royaume-uni", "japon", "italie", "france"],

  countries: {

    /* ===================== ALLEMAGNE ===================== */
    "allemagne": {
      name: "Allemagne (Reich allemand)",
      file: "allemagne.html",
      flag: "allemagne",
      ideology: "fascism", ideologyLabel: "Fasciste",
      leader: "Adolf Hitler",
      difficulty: 2,
      accent: "#9aa3ad",
      tagline: "La machine de guerre de l'Axe : industrie d'élite, blitzkrieg, mais étranglée par les ressources.",
      overview:
        "L'Allemagne est la puissance la plus complète du jeu pour apprendre : énorme industrie de départ, recherche en avance, et un arbre de focus entièrement refait par Götterdämmerung qui te guide vers la guerre. Ta partie suit un calendrier serré — réarmer, annexer l'Autriche, les Sudètes et la Tchécoslovaquie, puis envahir la Pologne (déclenche la guerre), abattre la France, et trancher l'URSS avant l'hiver. Tes deux vrais ennemis ne sont pas les Alliés mais la pénurie de pétrole/caoutchouc et la montre.",
      strengths: [
        "Industrie de départ massive (usines civiles ET militaires) + bonus de construction.",
        "Recherche en avance avec slots supplémentaires faciles via focus.",
        "Arme blindée et aérienne très fortes ; doctrine Mobile Warfare (blitz) taillée pour elle.",
        "Arbre de focus Götterdämmerung riche : Cercle intérieur (Speer/Göring/Himmler), V-armes, jets."
      ],
      weaknesses: [
        "Ressources critiques : caoutchouc et pétrole insuffisants → dépendance aux raffineries synthétiques.",
        "Position centrale = risque de guerre sur deux fronts (France/URSS).",
        "Pénalité d'incohérence (-15% PP) si tu disperses tes choix dans le Cercle intérieur.",
        "Marine faible : oublie le débarquement au Royaume-Uni en début/milieu de partie."
      ],
      start: [
        "Date de bascule : la guerre arrive en sept. 1939 avec l'invasion de la Pologne. Tu décides du tempo.",
        "Tu commences avec une Rhénanie démilitarisée à reprendre (1er focus) et l'Autriche/Tchéquie à absorber sans tirer.",
        "Industrie de loin supérieure à tes voisins — exploite-la AVANT que les Alliés ne se réarment.",
        "Tu es le chef de l'Axe : l'Italie et le Japon te suivront ; gère tes garanties et le pacte avec l'URSS (Molotov-Ribbentrop)."
      ],
      focus: [
        { name: "Rhénanie (Rhineland)", why: "Premier focus obligatoire : remilitarise la Rhénanie, +PP et lance la machine." },
        { name: "Branche armée : Réforme de l'armée / Innovations", why: "Bonus d'XP de recherche armée et déblocages militaires précoces." },
        { name: "Plan de quatre ans (Four Year Plan)", why: "Cœur économique : ouvre Autarcie, Hermann-Göring-Werke, KdF-Wagen et un slot de recherche." },
        { name: "Autarcie + Hermann-Göring-Werke", why: "Réduit la dépendance au commerce et booste l'industrie lourde — vital vu tes ressources." },
        { name: "KdF-Wagen / Reichsautobahn", why: "Bonus d'usines civiles et de construction : empile l'industrie tant que tu as le temps." },
        { name: "Anschluss (Autriche)", why: "Annexion gratuite : industrie + manpower, sans guerre." },
        { name: "Demande des Sudètes → 1re crise tchécoslovaque", why: "Récupère les Sudètes puis le reste de la Tchéquie sans combat (si l'IA cède)." },
        { name: "Cercle intérieur : choisis UNE ligne (Speer recommandé)", why: "Speer = industrie/construction surpuissante. Göring = air, Himmler = répression/SS. Ne disperse pas : pénalité d'incohérence." },
        { name: "Demande de Memel + Pacte avec l'URSS (Molotov-Ribbentrop)", why: "Sécurise l'est et prépare le partage de la Pologne." },
        { name: "Justification / Fabrication sur la Pologne", why: "Déclenche la Seconde Guerre mondiale au moment où ton armée est prête (idéalement été 1939)." },
        { name: "Branches de guerre (selon l'évolution)", why: "Plus tard : guerre prolongée, V-armes, jets He-162, ou paix séparée selon ta partie." }
      ],
      research: [
        { cat: "Industrie (priorité absolue)", items: ["Industrie concentrée I→ (tu es stable, pas bombardé tôt)", "Outillage / machines-outils", "Construction (les 2-3 premiers niveaux)", "Raffinage du pétrole + caoutchouc synthétique"] },
        { cat: "Armée", items: ["Chars moyens (châssis + tourelle 3 hommes)", "Artillerie + artillerie automotrice", "Infanterie / armes d'infanterie", "Génie + appui (logistique, recon)"] },
        { cat: "Air", items: ["Chasseurs (priorité supériorité aérienne)", "Appui rapproché (CAS)", "Moteurs aéronautiques", "Bombardiers tactiques (optionnel)"] },
        { cat: "Soutien / électronique", items: ["Chiffrement + déchiffrement (radar/encryption)", "Radar", "Mécanisation (half-tracks) si blitz lourd"] }
      ],
      construction: [
        { phase: "1936 → mi-1938 : ÉCONOMIE", items: ["Usines civiles à fond (elles se rentabilisent dans le temps).", "Infrastructure uniquement dans les états à 4+ slots libres / faible infra.", "Raffineries synthétiques tôt pour le caoutchouc."] },
        { phase: "Mi-1938 → 1939 : BASCULE MILITAIRE", items: ["Bascule vers usines militaires (vise un gros stock d'équipement avant la Pologne).", "Continue raffineries (pétrole pour l'aviation et les blindés).", "Quelques chantiers navals seulement (sous-marins éventuels)."] },
        { phase: "Guerre : SOUTIEN", items: ["DCA sur les états industriels clés (Ruhr) contre les bombardements alliés.", "Aérodromes près des fronts pour projeter ta supériorité aérienne.", "Lois économiques : passe en Économie de guerre dès que possible."] }
      ],
      templates: [
        { name: "Infanterie de ligne", role: "Tenir le front / occuper", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Le cheval de bataille. 9× infanterie pure (20w) si tu manques d'usines d'artillerie." },
        { name: "Panzer (chars moyens)", role: "Percée & encerclement", width: "35-40", line: ["10-13× Char moyen", "5-6× Mécanisé/Motorisé"], support: ["Génie d'assaut", "Char lance-flammes moyen", "DCA", "Logistique", "Recon blindée"], note: "Garde l'org > 30. Ajoute 1 chasseur de chars moyen si tu affrontes des blindés. C'est ton outil d'encerclement (Kessel)." },
        { name: "Motorisé / mécanisé d'accompagnement", role: "Refermer les poches", width: "35", line: ["6× Motorisé", "4× Char moyen"], support: ["Recon", "Logistique", "Génie"], note: "Plus rapide que les Panzers : sert à fermer les chaudrons et exploiter les percées." }
      ],
      doctrines: {
        land: "Guerre mobile (Mobile Warfare) — la doctrine blitzkrieg historique : bonus de percée, d'org et de vitesse blindée. Alternative solide en solo : Force de feu supérieure (Superior Firepower).",
        air: "Intégrité opérationnelle (chasseurs durables) ou Destruction stratégique. Priorité : supériorité aérienne au-dessus de tes fronts.",
        navy: "Marine secondaire : Frappe sous-marine (guerre commerciale contre le Royaume-Uni) si tu investis, sinon ignore."
      },
      war: [
        { phase: "1939", title: "Pologne", text: "Concentre tes Panzers au sud et au nord, perce et encercle Varsovie. L'URSS attaque par l'est (pacte). Capitulation en ~3 semaines. Repositionne tout à l'ouest." },
        { phase: "1940", title: "France (Sichelschnitt)", text: "Ne fonce pas par la Belgique de face. Masse tes blindés face aux Ardennes / Sedan, perce le point faible, fonce vers la Manche et encercle les armées alliées en Belgique. La France tombe en 1-2 mois." },
        { phase: "1940-41", title: "Royaume-Uni ?", text: "Sea Lion est risqué : il faut la supériorité aérienne sur la Manche + contrôle naval temporaire. Beaucoup l'ignorent et passent directement à l'est. Sinon : bataille d'Angleterre + sous-marins." },
        { phase: "1941", title: "Barbarossa", text: "Attaque fin juin. Trois axes (Leningrad / Moscou / Caucase-pétrole). Encercle, ne pousse pas tout droit. Surveille l'attrition, le ravitaillement (supply) et l'hiver : sécurise des objectifs avant déc. 1941." }
      ],
      tips: [
        "Passe en Économie de guerre / Mobilisation partielle dès que les lois le permettent : +rendement d'usines.",
        "Garde 1 bataillon d'antichar dans tes divisions d'infanterie face aux blindés soviétiques.",
        "Le ravitaillement (supply) en URSS te tue plus que l'Armée rouge : construis/améliore les chemins de fer et utilise des compagnies de logistique.",
        "Ne déclare pas la guerre trop tôt : attends d'avoir un stock d'équipement et l'aviation prête."
      ],
      pitfalls: [
        "Disperser ses choix dans le Cercle intérieur → pénalité d'incohérence (-15% PP). Engage UNE ligne.",
        "Foncer tout droit en URSS sans refermer les poches : tu surextensionnes et l'org s'effondre.",
        "Négliger le caoutchouc : sans raffineries, ton aviation et tes blindés manquent d'équipement.",
        "Empiler les divisions sur un front étroit → pénalité de surcharge (combat width) : attaque large."
      ]
    },

    /* ===================== URSS ===================== */
    "urss": {
      name: "Union soviétique (URSS)",
      file: "urss.html",
      flag: "urss",
      ideology: "communism", ideologyLabel: "Communiste",
      leader: "Joseph Staline",
      difficulty: 3,
      accent: "#d9645c",
      tagline: "Le rouleau compresseur : manpower infini et profondeur stratégique, mais une armée handicapée par les Purges.",
      overview:
        "L'URSS gagne par la masse, l'espace et le temps. Ton défi en solo est de survivre à Barbarossa (juin 1941) : tu n'as pas besoin de gagner les premiers mois, juste de ne pas t'effondrer. Tu gères l'héritage des Grandes Purges (gros malus militaire au départ), tu industrialises via les plans quinquennaux (arbre No Step Back), puis tu inverses la guerre en 1942-43 par des encerclements massifs. Avec un mur d'infanterie correct et l'aviation, l'Allemagne IA s'épuise sur ta profondeur.",
      strengths: [
        "Manpower colossal : tu peux absorber des pertes énormes.",
        "Profondeur stratégique gigantesque : tu peux reculer en échangeant de l'espace contre du temps.",
        "Bonne base industrielle, dopée par les plans quinquennaux + slots de recherche.",
        "Doctrine Assaut de masse (Deep Battle) et chars défensifs (KV) très solides."
      ],
      weaknesses: [
        "Esprit national des Grandes Purges : gros malus à l'armée tant que tu ne le résorbes pas.",
        "Retard technologique de départ (équipement, officiers).",
        "Frontière ouest immense à défendre ; risque d'énormes chaudrons si tu défends mal.",
        "Dépendance à un bon commandement : sans officiers/généraux, ton armée plafonne."
      ],
      start: [
        "Date clé : Barbarossa, ~22 juin 1941. Toute ta partie 1936-41 sert à t'y préparer.",
        "Tu commences avec les Purges en cours : priorise les focus qui réduisent ce malus.",
        "Tu peux t'agrandir tôt (guerre d'Hiver contre la Finlande, États baltes, Bessarabie) via focus/décisions.",
        "Énorme manpower mais équipement en retard : l'industrie passe avant l'armée au début."
      ],
      focus: [
        { name: "Gérer les Grandes Purges (Великая чистка)", why: "Réduit/clôt le malus militaire des purges. À traiter tôt pour débloquer ton armée." },
        { name: "Premier plan quinquennal (industrie)", why: "Boosts massifs d'usines civiles et de recherche : la base de ta puissance future." },
        { name: "Slots de recherche", why: "Indispensable pour rattraper le retard tech (industrie, chars, avions)." },
        { name: "Deuxième plan quinquennal + industrie de guerre", why: "Bascule progressive vers l'usine militaire et l'équipement." },
        { name: "Réformes de l'armée / officiers (branche NSB)", why: "Améliore le corps des officiers et les bonus militaires : crucial avant 1941." },
        { name: "Expansions précoces (Finlande / Baltes / Bessarabie)", why: "Repousse ta frontière vers l'ouest et gagne industrie + manpower avant Barbarossa." },
        { name: "Ligne Staline / fortifications", why: "Prépare une ligne de défense en profondeur sur l'ouest." },
        { name: "Branche aviation / blindés selon ton style", why: "Monte une aviation pour contester le ciel et des chars T-34 pour contre-attaquer." }
      ],
      research: [
        { cat: "Industrie (priorité absolue)", items: ["Industrie concentrée (gros territoire, tu peux relocaliser)", "Construction", "Outillage", "Raffinage (carburant pour blindés/avions)"] },
        { cat: "Armée", items: ["Infanterie / armes d'infanterie (ton mur)", "Chars moyens (T-34) pour la contre-attaque", "Artillerie + antichar", "Génie + logistique"] },
        { cat: "Air", items: ["Chasseurs (contester la supériorité allemande)", "CAS", "Moteurs"] },
        { cat: "Soutien", items: ["Radar / chiffrement", "Chemins de fer / logistique (ravitaillement immense)"] }
      ],
      construction: [
        { phase: "1936 → 1939 : INDUSTRIE", items: ["Usines civiles à fond partout (tu as l'espace et le temps).", "Infrastructure dans l'Oural / l'est pour pouvoir y produire en sécurité.", "Raffineries pour le carburant."] },
        { phase: "1939 → mi-1941 : ARMER", items: ["Bascule vers usines militaires : stocke un maximum d'équipement d'infanterie.", "Forts sur les points de passage clés de la frontière ouest (pas partout — défense en profondeur).", "Aérodromes en retrait pour préserver ton aviation."] },
        { phase: "Guerre : RÉSILIENCE", items: ["DCA sur les centres industriels.", "Améliore les chemins de fer pour ravitailler le front mouvant.", "Reconstruis derrière la ligne : la profondeur est ton arme."] }
      ],
      templates: [
        { name: "Infanterie défensive (le mur)", role: "Tenir / saigner l'ennemi", width: "20", line: ["9× Infanterie", "1× Artillerie"], support: ["Génie", "Artillerie de soutien", "Antichar", "Recon"], note: "Spam-les par centaines. Le bataillon d'antichar est clé contre les Panzers. Largeur 20 pour la défense." },
        { name: "Char lourd défensif (KV)", role: "Bouchon imprenable", width: "30-35", line: ["6× Char lourd", "4× Mécanisé", "2× Char lourd artillerie"], support: ["Génie", "DCA", "Logistique"], note: "Armure très élevée = l'IA ne perce pas. Place-les sur les points faibles pour bloquer net." },
        { name: "Char moyen offensif (T-34)", role: "Contre-attaque & encerclement", width: "35", line: ["10× Char moyen", "6× Mécanisé"], support: ["Génie d'assaut", "Char lance-flammes", "DCA", "Logistique", "Recon"], note: "Réserve mobile pour refermer les poches dès 1942. Concentre-les sous tes meilleurs généraux (Joukov, Koniev)." }
      ],
      doctrines: {
        land: "Assaut de masse (Mass Assault → Deep Battle) : régénération de manpower, bonus à la masse et aux grands encerclements — la doctrine soviétique par excellence. Force de feu supérieure si tu préfères des divisions plus petites et meurtrières.",
        air: "Intégrité opérationnelle pour des chasseurs durables au-dessus du front.",
        navy: "Marine négligeable : ignore-la, c'est une guerre terrestre."
      },
      war: [
        { phase: "1939-40", title: "Expansion préparatoire", text: "Annexe les Baltes, prends la Bessarabie, fais la guerre d'Hiver contre la Finlande (attention : prépare-toi, l'IA finlandaise défend bien). Tu repousses ta ligne de départ vers l'ouest." },
        { phase: "Juin 1941", title: "Encaisser Barbarossa", text: "Ne défends pas au mètre près : recule en bon ordre pour éviter les chaudrons, garde une ligne continue. Laisse l'Allemagne s'étirer et perdre son ravitaillement. Conserve ton aviation." },
        { phase: "Hiver 1941-42", title: "Stabiliser", text: "L'hiver et l'attrition frappent l'Axe. Stabilise sur une ligne (souvent devant Moscou/Léningrad). Reconstitue tes stocks et tes divisions blindées." },
        { phase: "1942-44", title: "Rouleau compresseur", text: "Lance des contre-offensives avec tes T-34 concentrés : encercle les armées de l'Axe (poches à la Stalingrad). Une fois l'élan pris, pousse vers Berlin avec ta supériorité numérique." }
      ],
      tips: [
        "Ta priorité n°1 avant 1941 : industrie + réduire les Purges + slots de recherche. Pas l'armée tôt.",
        "Construis un VRAI mur continu : un seul trou et l'IA y enfonce un chaudron de 30 divisions.",
        "Garde une réserve mobile de chars derrière le front pour colmater et contre-encercler.",
        "L'aviation compte : sans chasseurs, le CAS allemand déchire ton infanterie."
      ],
      pitfalls: [
        "Défendre chaque province → tes armées se font encercler en masse les premières semaines.",
        "Négliger les Purges → ton armée reste handicapée jusqu'en pleine guerre.",
        "Tout miser sur les chars tôt : tu n'as pas l'industrie pour ça au début, fais d'abord le mur d'infanterie.",
        "Oublier le ravitaillement : tes contre-offensives s'essoufflent si tes chemins de fer ne suivent pas."
      ]
    },

    /* ===================== USA ===================== */
    "usa": {
      name: "États-Unis (USA)",
      file: "usa.html",
      flag: "usa",
      ideology: "democracy", ideologyLabel: "Démocratique",
      leader: "Franklin D. Roosevelt",
      difficulty: 2,
      accent: "#5aa0d8",
      tagline: "Le géant endormi : potentiel industriel illimité, mais bridé par les lois de neutralité et la distance.",
      overview:
        "Les USA, c'est le marathon : la plus grande économie potentielle du jeu, mais verrouillée au départ par les lois de neutralité (mobilisation économique faible, armée minuscule). Ta partie 1936-41 consiste à empiler l'industrie civile et à faire sauter la neutralité via l'arbre de focus. Quand tu entres en guerre (souvent via Pearl Harbor contre le Japon, fin 1941), tu déploies une marine et une aviation écrasantes, tu fais de l'island hopping dans le Pacifique et tu débarques en Europe avec le Royaume-Uni.",
      strengths: [
        "Potentiel industriel n°1 du jeu : à terme tu écrases tout le monde en production.",
        "Sécurité géographique totale : personne ne t'envahit, tu choisis tes guerres.",
        "Bon manpower + ressources abondantes sur ton sol.",
        "Lend-Lease : tu peux soutenir l'URSS/UK avant même d'entrer en guerre."
      ],
      weaknesses: [
        "Lois de neutralité : faible mobilisation et restrictions au départ — il faut du temps pour les lever.",
        "Armée de terre minuscule et arriérée en 1936.",
        "Tu dois projeter ta puissance par-delà deux océans : la logistique navale est cruciale.",
        "Tu entres tard : ne sois pas pressé, c'est un jeu de patience."
      ],
      start: [
        "Aucune menace directe : tu as tout le temps de monter ton économie.",
        "Lois de neutralité actives : ton premier travail politique est de les faire sauter par focus.",
        "Pearl Harbor (déc. 1941) est le déclencheur historique de ton entrée en guerre contre le Japon.",
        "Tu peux pencher démocrate (historique), mais aussi fasciste/communiste via l'arbre (alt-history)."
      ],
      focus: [
        { name: "War Department / réorganisation militaire", why: "Lance les bonus militaires et la planification : tu pars de très bas." },
        { name: "Branche industrielle (les gros boosts d'usines)", why: "Le cœur de ta partie : empile les usines civiles, puis les militaires." },
        { name: "Slots de recherche", why: "Avec ton industrie, plus de slots = avance technologique généralisée." },
        { name: "Lever les lois de neutralité (focus politiques)", why: "Indispensable pour passer en économie mobilisée et pouvoir intervenir." },
        { name: "Conscription / mobilisation", why: "Augmente ton réservoir de recrues pour lever de vraies armées." },
        { name: "Chantiers navals / branche marine", why: "Prépare ta flotte du Pacifique (porte-avions surtout)." },
        { name: "Lend-Lease / aide aux Alliés", why: "Soutiens l'URSS et le Royaume-Uni pendant que tu montes en puissance." },
        { name: "Branche d'intervention (Pacifique / Europe)", why: "Oriente ton entrée en guerre selon le théâtre que tu vises." }
      ],
      research: [
        { cat: "Industrie (priorité absolue, longtemps)", items: ["Industrie concentrée (tu n'es pas bombardé)", "Construction (plusieurs niveaux)", "Outillage", "Raffinage"] },
        { cat: "Marine (théâtre Pacifique)", items: ["Porte-avions + aviation embarquée", "Croiseurs / destroyers (escorte)", "Sous-marins (optionnel)", "Catapultes / radar naval"] },
        { cat: "Air", items: ["Chasseurs (terrestres + embarqués)", "CAS / bombardiers en piqué navals", "Bombardiers stratégiques (frapper le Japon/Allemagne)", "Moteurs"] },
        { cat: "Armée", items: ["Infanterie + marines (débarquements)", "Chars moyens", "Artillerie + antichar"] }
      ],
      construction: [
        { phase: "1936 → 1941 : ÉCONOMIE PURE", items: ["Usines civiles à fond — tu as des années devant toi, capitalise.", "Chantiers navals en parallèle (la flotte met du temps à sortir).", "Infrastructure là où c'est nécessaire."] },
        { phase: "1941 → guerre : ARMEMENT", items: ["Bascule une partie vers usines militaires (avions + équipement terrestre).", "Continue les chantiers navals (porte-avions = clé du Pacifique).", "Ports / aérodromes pour projeter dans le Pacifique."] },
        { phase: "Guerre : PROJECTION", items: ["Bases avancées (ports, aérodromes) sur les îles capturées.", "Maintiens un flux constant d'équipement : ton avantage est la quantité.", "Économie de guerre totale une fois les lois levées."] }
      ],
      templates: [
        { name: "Infanterie (Europe/Pacifique)", role: "Tenir & avancer", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Standard polyvalent. Avec ton industrie tu peux te permettre l'artillerie." },
        { name: "Marines", role: "Débarquements amphibies", width: "18-20", line: ["7× Marines", "2× Artillerie"], support: ["Génie", "Artillerie", "DCA", "Recon"], note: "Bonus de débarquement : la pointe de l'island hopping et du Jour J. Forces spéciales (limite de quota)." },
        { name: "Char moyen", role: "Percée en Europe", width: "35-40", line: ["10× Char moyen", "6× Mécanisé"], support: ["Génie d'assaut", "Char lance-flammes", "DCA", "Logistique", "Recon"], note: "Une fois débarqué en France, tes blindés écrasent une Wehrmacht déjà usée par l'URSS." }
      ],
      doctrines: {
        land: "Force de feu supérieure (Superior Firepower) : énorme bonus de dégâts (artillerie/soutien), parfaite avec ton industrie. C'est LA doctrine américaine.",
        air: "Bombardement de zone / Destruction stratégique pour écraser l'industrie ennemie ; Intégrité opérationnelle pour la supériorité aérienne tactique.",
        navy: "Frappe de base (Base Strike) : doctrine porte-avions — domine le Pacifique avec l'aviation embarquée."
      },
      war: [
        { phase: "1936-41", title: "Industrialisation", text: "Aucune guerre. Tu empiles les usines civiles, lèves les lois de neutralité, montes des chantiers navals et fais du Lend-Lease. Patience absolue." },
        { phase: "Déc. 1941", title: "Pearl Harbor / entrée en guerre", text: "Le Japon t'attaque (ou tu provoques l'entrée via focus). Tu mobilises enfin à plein régime. Sécurise Hawaï, l'Australie, et commence à contester la marine japonaise." },
        { phase: "1942-44", title: "Pacifique — Island hopping", text: "Domine la mer avec tes porte-avions, gagne la supériorité aérienne île par île, débarque tes marines. Coupe le pétrole du Japon, étrangle-le avec sous-marins/aviation navale." },
        { phase: "1943-45", title: "Europe — Jour J", text: "Avec le Royaume-Uni, prépare une masse de divisions et débarque en France/Italie. La Wehrmacht, déjà saignée à l'est, ne tient pas sur deux fronts. Course vers Berlin." }
      ],
      tips: [
        "Ne te précipite pas : chaque usine civile construite tôt se rentabilise pendant des années.",
        "Construis tes porte-avions TÔT : ils sont longs à produire et décident du Pacifique.",
        "Le Lend-Lease maintient l'URSS et l'UK en vie — et te donne de l'XP/relations.",
        "Garde une réserve de transports navals et la supériorité navale avant tout débarquement."
      ],
      pitfalls: [
        "Vouloir attaquer trop tôt avec une armée 1936 minuscule : tu n'es pas prêt avant l'industrie.",
        "Débarquer sans supériorité aérienne ET navale → tes troupes coulent ou sont repoussées.",
        "Négliger les chantiers navals : sans flotte, tu ne projettes rien.",
        "Oublier de lever les lois de neutralité : tu restes bridé économiquement."
      ]
    },

    /* ===================== ROYAUME-UNI ===================== */
    "royaume-uni": {
      name: "Royaume-Uni",
      file: "royaume-uni.html",
      flag: "royaume-uni",
      ideology: "democracy", ideologyLabel: "Démocratique",
      leader: "George VI / N. Chamberlain",
      difficulty: 3,
      accent: "#6f8fd0",
      tagline: "L'empire des mers : la Royal Navy domine les océans, mais l'île doit survivre au Blitz.",
      overview:
        "Le Royaume-Uni joue la défense navale et aérienne avant l'offensive. Tu possèdes la plus grande marine du jeu et un empire mondial, mais une armée de terre et un manpower métropolitain limités, plus un malus de guerre impopulaire. Ton plan : gagner la bataille d'Angleterre (chasseurs + radar + DCA), sécuriser la Méditerranée et l'Afrique du Nord contre l'Italie, étrangler l'Allemagne par le blocus naval, puis débarquer en Europe avec les USA.",
      strengths: [
        "Royal Navy : la flotte la plus puissante au départ, contrôle des mers et des convois.",
        "Empire mondial : manpower et ressources via les dominions et colonies.",
        "Bonne aviation (Spitfire/radar) pour gagner la bataille d'Angleterre.",
        "Position insulaire : très difficile à envahir si tu tiens la Manche."
      ],
      weaknesses: [
        "Armée de terre et manpower métropolitain limités.",
        "Malus politiques (guerre impopulaire, désarmement) à lever par focus.",
        "Empire dispersé : tu défends sur plusieurs théâtres à la fois (Europe, Méditerranée, Asie).",
        "Dépendance aux convois : la guerre sous-marine allemande peut t'étrangler."
      ],
      start: [
        "Pas de menace immédiate, mais l'Allemagne et l'Italie montent : prépare l'air et la mer.",
        "Tu hérites de malus politiques à résorber (focus) pour mobiliser correctement.",
        "Tes dominions (Canada, Australie, Inde...) fournissent du manpower si tu gères l'empire.",
        "L'Italie menace la Méditerranée (Suez, Gibraltar, Malte) : un théâtre prioritaire."
      ],
      focus: [
        { name: "Branche politique : lever les malus / réarmement", why: "Résorbe les esprits nationaux négatifs et autorise une vraie mobilisation." },
        { name: "Industrie + slots de recherche", why: "Renforce ta base industrielle et ton avance technologique." },
        { name: "Branche aérienne (RAF / radar / Spitfire)", why: "Indispensable pour gagner la bataille d'Angleterre et couvrir la Manche." },
        { name: "Branche navale (Royal Navy)", why: "Entretiens ta domination des mers et tes capacités de débarquement." },
        { name: "Conscription / mobilisation de l'empire", why: "Élargis ton réservoir de manpower au-delà de l'île." },
        { name: "Défense de la Méditerranée / Afrique", why: "Sécurise Suez, Gibraltar et Malte face à l'Italie." },
        { name: "Coopération avec les USA / Alliés", why: "Prépare les débarquements conjoints et le Lend-Lease entrant." }
      ],
      research: [
        { cat: "Air (priorité)", items: ["Chasseurs (Spitfire) — supériorité au-dessus de la Manche", "Radar (énorme bonus défensif)", "CAS / bombardiers tactiques", "Moteurs aéronautiques"] },
        { cat: "Marine", items: ["Porte-avions + aviation embarquée", "Destroyers / sonar (anti-sous-marins)", "Croiseurs", "Radar naval"] },
        { cat: "Industrie", items: ["Industrie concentrée puis dispersée si bombardé", "Construction", "Raffinage", "Outillage"] },
        { cat: "Armée", items: ["Infanterie", "Chars moyens (pour débarquer plus tard)", "Artillerie + antichar"] }
      ],
      construction: [
        { phase: "1936 → 1939 : BASE + AIR/MER", items: ["Usines civiles d'abord.", "Radar le long de la côte sud (bataille d'Angleterre).", "Chantiers navals pour entretenir/renforcer la flotte."] },
        { phase: "1939 → 1941 : DÉFENSE DE L'ÎLE", items: ["DCA sur Londres et les centres industriels (contre le Blitz).", "Aérodromes dans le sud de l'Angleterre.", "Usines militaires (avions en priorité)."] },
        { phase: "1941+ : PROJECTION", items: ["Bases en Méditerranée / Afrique du Nord.", "Ports et aérodromes pour préparer les débarquements.", "Maintiens la production de destroyers contre les U-boots."] }
      ],
      templates: [
        { name: "Infanterie de défense côtière", role: "Garder les côtes / l'empire", width: "10-20", line: ["5-9× Infanterie", "(1× Artillerie)"], support: ["Génie", "Artillerie", "DCA"], note: "Tient les ports contre les débarquements le temps que la flotte intervienne. Spam bon marché." },
        { name: "Infanterie de ligne", role: "Afrique / Europe", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Le standard pour l'Afrique du Nord et plus tard le continent." },
        { name: "Char moyen / Marines", role: "Débarquement & percée", width: "20-35", line: ["Marines 7+2 OU 10× Char moyen + 6× Mécanisé"], support: ["Génie (d'assaut)", "Logistique", "Recon", "DCA"], note: "Marines pour ouvrir une tête de pont, chars pour exploiter une fois débarqué avec les USA." }
      ],
      doctrines: {
        land: "Grand plan de bataille (Grand Battleplan) : bonus de planification et de débarquement — historique et adapté à ton style offensif tardif. Force de feu supérieure en alternative.",
        air: "Intégrité opérationnelle pour des chasseurs durables (bataille d'Angleterre) ; Destruction stratégique pour bombarder l'Allemagne.",
        navy: "Suprématie navale (Fleet in Being) ou Frappe de base selon ton ratio cuirassés/porte-avions — domine les convois et la Manche."
      },
      war: [
        { phase: "1939-40", title: "Tenir après la chute de la France", text: "Quand la France tombe, rapatrie ton corps expéditionnaire, renforce l'aviation et le radar. Ne perds pas ta flotte bêtement." },
        { phase: "1940", title: "Bataille d'Angleterre", text: "Concentre tes chasseurs au-dessus du sud de l'Angleterre, appuie-toi sur le radar et la DCA. Gagne la supériorité aérienne et Sea Lion devient impossible pour l'Allemagne." },
        { phase: "1940-42", title: "Méditerranée & Afrique du Nord", text: "Bats la marine italienne, sécurise Malte/Suez/Gibraltar, repousse l'Axe en Afrique. C'est ton théâtre offensif principal avant le continent." },
        { phase: "1943-45", title: "Retour sur le continent", text: "Avec les USA, masse les divisions, gagne le ciel, et débarque (Italie puis France). Pousse vers l'Allemagne pendant qu'elle s'effondre à l'est." }
      ],
      tips: [
        "Le radar côtier + des chasseurs durables = bataille d'Angleterre gagnée presque automatiquement.",
        "Garde des destroyers en nombre : la guerre sous-marine allemande peut couper tes convois.",
        "Ne disperse pas ta flotte : combats en flottes regroupées avec couverture aérienne.",
        "Utilise tes dominions pour le manpower et pour ouvrir des fronts secondaires."
      ],
      pitfalls: [
        "Engager la Royal Navy sans couverture aérienne contre l'aéronavale ennemie → pertes lourdes.",
        "Laisser tomber l'Afrique du Nord : si l'Axe prend Suez, ta Méditerranée s'effondre.",
        "Négliger l'anti-sous-marin : tes convois (et ton ravitaillement d'empire) s'effondrent.",
        "Débarquer en Europe trop tôt, sans les USA ni la supériorité aérienne."
      ]
    },

    /* ===================== JAPON ===================== */
    "japon": {
      name: "Japon (Empire du Japon)",
      file: "japon.html",
      flag: "japon",
      ideology: "neutral", ideologyLabel: "Non-aligné (militariste)",
      leader: "Hirohito / Hideki Tōjō",
      difficulty: 3,
      accent: "#d9645c",
      tagline: "Le tigre du Pacifique : marine redoutable, mais une soif de pétrole qui dicte toute la stratégie.",
      overview:
        "Le Japon vit et meurt par la mer et par le pétrole. Tu commences avec une marine de premier plan et une guerre imminente contre la Chine, mais des ressources critiques (pétrole, caoutchouc) qui t'obligent à conquérir l'Asie du Sud-Est. Ton plan : neutraliser la Chine vite (en exploitant le mécanisme d'escalade du Pont Marco-Polo), bâtir une flotte de porte-avions, puis frapper les USA/UK (Pearl Harbor) pour saisir les Indes néerlandaises (pétrole) et la Malaisie (caoutchouc) avant que le géant américain ne se réveille.",
      strengths: [
        "Marine puissante (2e du jeu) avec de bons porte-avions et une aéronavale redoutable.",
        "Bonne position pour des débarquements en chaîne dans le Pacifique.",
        "Arbre de focus orienté conquête (Sphère de coprospérité, industrie de guerre).",
        "Infanterie correcte et bonus contre une Chine désorganisée."
      ],
      weaknesses: [
        "Pénurie chronique de pétrole et de caoutchouc → dépendance à la conquête (Indes néerlandaises).",
        "Malus de départ du Pont Marco-Polo (gros -% à l'attaque contre la Chine).",
        "Industrie moyenne, dispersée sur des îles : logistique navale fragile.",
        "Face aux USA, le temps joue contre toi : tu dois gagner vite."
      ],
      start: [
        "Guerre avec la Chine imminente (incident du Pont Marco-Polo, 1937).",
        "Ressources critiques : tu importes pétrole et caoutchouc — vulnérable à un embargo.",
        "Marine forte mais traité naval de Londres limitant : songe à le quitter via focus.",
        "Mandchourie (Mandchoukouo) et Corée sous ton contrôle : base industrielle continentale."
      ],
      focus: [
        { name: "Purger la faction Kōdōha", why: "Stabilise ta politique militaire et débloque la suite de l'arbre." },
        { name: "Guider les Zaibatsus", why: "Boost industriel via les grands conglomérats." },
        { name: "Loi de mobilisation nationale + slots de recherche", why: "Augmente ta capacité de production et ton avance technologique." },
        { name: "Quitter le traité naval de Londres", why: "Libère la construction de gros navires (cuirassés, porte-avions)." },
        { name: "Sphère de coprospérité de la Grande Asie orientale", why: "Justifie et prépare l'expansion vers l'Asie du Sud-Est." },
        { name: "Incident du Pont Marco-Polo", why: "Déclenche la guerre avec la Chine (au moment où tu es prêt)." },
        { name: "Nationaliser l'industrie de guerre / État de défense nationale", why: "Bascule l'économie vers l'effort de guerre." },
        { name: "Branche d'expansion (Pacifique / Indochine / Indes)", why: "Oriente la conquête des ressources (pétrole, caoutchouc)." }
      ],
      research: [
        { cat: "Marine (priorité)", items: ["Porte-avions + aviation embarquée (ton arme maîtresse)", "Cuirassés / croiseurs", "Destroyers + sonar", "Radar naval"] },
        { cat: "Air", items: ["Aéronavale (bombardiers navals) — coule les flottes ennemies", "Chasseurs (embarqués + terrestres)", "CAS", "Moteurs"] },
        { cat: "Industrie", items: ["Industrie concentrée", "Construction", "Raffinage (carburant !)", "Caoutchouc synthétique"] },
        { cat: "Armée", items: ["Infanterie + marines (débarquements d'îles)", "Artillerie", "Chars légers/moyens (Chine)"] }
      ],
      construction: [
        { phase: "1936 → 1937 : PRÉ-CHINE", items: ["Usines civiles + chantiers navals (la flotte est ton identité).", "Raffineries pour atténuer la pénurie de carburant.", "Infrastructure en Mandchourie."] },
        { phase: "1937 → 1941 : MONTÉE EN PUISSANCE", items: ["Bascule vers usines militaires (avions navals + équipement).", "Chantiers navals à fond : porte-avions supplémentaires.", "Ports/aérodromes sur les îles avancées."] },
        { phase: "Guerre du Pacifique", items: ["Bases avancées sur les îles conquises.", "Raffineries sur les champs pétroliers capturés (Indes néerlandaises).", "DCA et défense côtière sur les îles clés."] }
      ],
      templates: [
        { name: "Infanterie (Chine)", role: "Conquête continentale", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "Recon", "DCA"], note: "Suffisant contre la Chine désorganisée. Spam économique." },
        { name: "Marines", role: "Débarquements d'îles", width: "18-20", line: ["7× Marines", "2× Artillerie"], support: ["Génie", "Artillerie", "DCA", "Recon"], note: "Cœur de l'island hopping inversé : prends les îles du Pacifique et l'Asie du Sud-Est. Forces spéciales." },
        { name: "Char léger/moyen", role: "Percée en Chine", width: "20-35", line: ["Chars légers/moyens + Motorisé"], support: ["Recon", "Génie", "Logistique"], note: "Optionnel : accélère l'encerclement des armées chinoises sur la côte." }
      ],
      doctrines: {
        land: "Assaut de masse ou Grand plan de bataille pour la guerre de Chine (peu de blindés, beaucoup d'infanterie).",
        air: "Base Strike navale couplée à une aéronavale forte : coule les flottes US/UK depuis tes porte-avions et bases.",
        navy: "Frappe de base (Base Strike) : doctrine porte-avions — c'est l'âme de la marine japonaise. Domine par l'aviation embarquée + aéronavale terrestre."
      },
      war: [
        { phase: "1937", title: "Guerre avec la Chine", text: "Laisse la Chine t'attaquer (le malus Marco-Polo pénalise TON attaque). Tiens la ligne, puis utilise le bouton d'escalade dans le menu Décisions à chaque disponibilité pour lever les malus. Encercle les armées chinoises sur la côte. Capitulation en ~1 an." },
        { phase: "1940", title: "Sécuriser les ressources continentales", text: "Indochine française (via décisions après la chute de la France), Mandchourie : prépare ta logistique et ton industrie pour la grande guerre." },
        { phase: "Déc. 1941", title: "Pearl Harbor & ruée du sud", text: "Frappe la flotte américaine à Pearl Harbor (chance de succès réduite en 1.19 mais améliorable par focus). Simultanément, débarque aux Philippines, en Malaisie (caoutchouc) et fonce vers les Indes néerlandaises (PÉTROLE)." },
        { phase: "1942-44", title: "Défendre le périmètre", text: "Tu as saisi tes ressources : maintenant tiens le périmètre insulaire contre la contre-offensive américaine. Concentre tes porte-avions, choisis tes batailles navales, fortifie les îles clés. Le temps joue contre toi — chaque mois gagné compte." }
      ],
      tips: [
        "Contre la Chine : NE FONCE PAS au début. Défends, escalade via décisions, puis encercle. Le malus s'efface avec l'escalade.",
        "Le pétrole est ta survie : les Indes néerlandaises sont l'objectif stratégique n°1 de la guerre du Pacifique.",
        "Concentre tes porte-avions en une flotte ; sépare jamais ton aéronavale de sa couverture de chasse.",
        "Quitte le traité naval de Londres tôt pour débrider ta construction navale."
      ],
      pitfalls: [
        "Attaquer la Chine de front sous le malus Marco-Polo → tu t'écrases. Laisse-la venir, puis escalade.",
        "Déclarer la guerre aux USA sans avoir d'abord sécurisé le pétrole : tu tombes en panne sèche.",
        "Disperser ta flotte île par île : elle se fait détruire en détail par l'US Navy.",
        "Négliger l'anti-sous-marin : les sous-marins américains étranglent tes convois de ressources."
      ]
    },

    /* ===================== ITALIE ===================== */
    "italie": {
      name: "Italie (Royaume d'Italie)",
      file: "italie.html",
      flag: "italie",
      ideology: "fascism", ideologyLabel: "Fasciste",
      leader: "Benito Mussolini",
      difficulty: 3,
      accent: "#5fa86f",
      tagline: "Le défi méditerranéen : position stratégique en or, mais armée et industrie médiocres.",
      overview:
        "L'Italie (refaite par By Blood Alone) est plus exigeante : ta position en Méditerranée est superbe, mais ton armée et ton industrie sont en deçà des autres majeures. Tu commences souvent déjà engagé en Éthiopie. Ton plan : consolider l'Afrique de l'Est, intervenir en Espagne pour de l'XP et des bonus, puis viser le grand objectif — fermer la Méditerranée en prenant l'Afrique du Nord britannique (Suez/Gibraltar) avec l'aide de l'Afrika Korps allemand, tout en dominant la mer face à la Royal Navy.",
      strengths: [
        "Position stratégique centrale en Méditerranée (Suez, Gibraltar, Malte à portée).",
        "Marine correcte (Regia Marina) pour contester la Méditerranée.",
        "Arbre By Blood Alone flexible : industrie nord/sud, slot de recherche, refontes armée/air/marine.",
        "Allié majeur de l'Axe : profite de l'aide allemande et de fronts partagés."
      ],
      weaknesses: [
        "Industrie et technologie de départ faibles pour une majeure.",
        "Armée de qualité médiocre : doctrine et équipement à rattraper.",
        "Ressources limitées (pétrole notamment).",
        "Risque d'enlisement (Grèce, Afrique) si tu surextensionnes sans l'Allemagne."
      ],
      start: [
        "Souvent déjà en guerre / en train de finir la conquête de l'Éthiopie en 1936.",
        "Position méditerranéenne : tu peux frapper l'Afrique du Nord et le Moyen-Orient britanniques.",
        "Industrie modeste : priorise l'économie tôt, ne te disperse pas militairement.",
        "Tu peux intervenir dans la guerre civile espagnole (côté nationaliste) pour des bonus."
      ],
      focus: [
        { name: "Branche industrielle (nord/sud + slot de recherche)", why: "Renforce ta base industrielle faible : priorité n°1." },
        { name: "Pacifier l'Éthiopie / Afrique de l'Est", why: "Consolide tes gains coloniaux et libère des troupes." },
        { name: "Refonte de l'armée (Regio Esercito)", why: "Améliore l'esprit national militaire et tes bonus terrestres." },
        { name: "Refonte navale (Regia Marina)", why: "Renforce ta flotte pour disputer la Méditerranée à la Royal Navy." },
        { name: "Intervention en Espagne", why: "XP de combat + bonus + un allié potentiel au sud-ouest." },
        { name: "Refonte aérienne (Regia Aeronautica)", why: "Couvre tes flottes et tes offensives africaines." },
        { name: "Branche d'expansion (Albanie, Grèce, Méditerranée)", why: "Prépare tes objectifs régionaux — mais évite de t'éparpiller." }
      ],
      research: [
        { cat: "Industrie (priorité)", items: ["Industrie concentrée", "Construction", "Outillage", "Raffinage (carburant rare)"] },
        { cat: "Marine", items: ["Croiseurs / cuirassés (Méditerranée)", "Destroyers + sonar", "Sous-marins (guerre des convois)", "Radar naval"] },
        { cat: "Armée", items: ["Infanterie", "Montagnards / marines (terrain africain & grec)", "Artillerie + antichar", "Chars légers/moyens"] },
        { cat: "Air", items: ["Chasseurs", "CAS", "Aéronavale", "Moteurs"] }
      ],
      construction: [
        { phase: "1936 → 1938 : ÉCONOMIE", items: ["Usines civiles d'abord (ton industrie est faible, rattrape).", "Raffineries (carburant).", "Infrastructure coloniale (Libye) pour soutenir l'offensive africaine."] },
        { phase: "1938 → 1940 : ARMER", items: ["Usines militaires + chantiers navals.", "Ports et aérodromes en Libye / Dodécanèse.", "DCA sur le nord industriel."] },
        { phase: "Guerre méditerranéenne", items: ["Bases avancées vers l'Égypte.", "Renforce la logistique africaine (le ravitaillement dans le désert est dur).", "Défense côtière des ports clés."] }
      ],
      templates: [
        { name: "Infanterie de ligne", role: "Front principal", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Standard. Garde-les bon marché vu ton industrie limitée." },
        { name: "Montagnards / Marines", role: "Désert, montagne, débarquement", width: "18-25", line: ["7-9× Montagnards", "(2× Artillerie)"], support: ["Génie", "Artillerie", "Recon"], note: "Excellents en terrain africain/grec accidenté et pour les débarquements en Méditerranée." },
        { name: "Char léger/moyen", role: "Percée en Afrique", width: "20-35", line: ["Chars + Motorisé/Mécanisé"], support: ["Recon", "Logistique", "Génie"], note: "La logistique du désert limite les grosses divisions : reste raisonnable et mobile." }
      ],
      doctrines: {
        land: "Force de feu supérieure (divisions plus petites mais meurtrières, économe en manpower) ou Guerre mobile pour l'Afrique.",
        air: "Intégrité opérationnelle pour couvrir tes flottes et l'Afrique du Nord.",
        navy: "Suprématie navale ou Frappe de base : dispute la Méditerranée, coule les convois britanniques, protège tes liaisons vers la Libye."
      },
      war: [
        { phase: "1936", title: "Finir l'Éthiopie", text: "Termine et pacifie la conquête est-africaine, puis rapatrie/réorganise tes forces. Ne lance rien d'autre tant que ce n'est pas réglé." },
        { phase: "1936-39", title: "Espagne & préparation", text: "Envoie un corps en Espagne (nationalistes) pour de l'XP et des bonus. En parallèle, monte ton industrie et ta marine. Choisis ton grand objectif (Afrique du Nord)." },
        { phase: "1940", title: "Afrique du Nord", text: "Quand l'Allemagne attaque la France, frappe l'Égypte britannique depuis la Libye. Vise Suez. Coordonne avec l'Afrika Korps allemand : à deux, vous pouvez fermer la Méditerranée." },
        { phase: "1940-42", title: "Maîtrise de la Méditerranée", text: "Bats ou neutralise la Royal Navy en mer (avec couverture aérienne depuis la Sicile/Libye), prends Malte et Gibraltar si possible. Évite l'enlisement en Grèce sans appui allemand." }
      ],
      tips: [
        "Priorise l'industrie tôt : tu pars derrière les autres majeures, rattrape avant de te battre.",
        "Ne t'attaque pas seul à la Grèce ou à l'Afrique sans plan : coordonne avec l'Allemagne.",
        "La couverture aérienne depuis la Sicile/Libye est ce qui rend ta marine viable face à la Royal Navy.",
        "Montagnards/marines + bonus de terrain = ton armée frappe au-dessus de son niveau dans le désert et les montagnes."
      ],
      pitfalls: [
        "Te disperser sur tous les fronts (Grèce + Afrique + Espagne) → tu t'effondres partout.",
        "Engager la Regia Marina sans couverture aérienne contre la Royal Navy → désastre.",
        "Négliger l'industrie : sans rattrapage, ton armée reste sous-équipée toute la partie.",
        "Surextensionner en Afrique sans logistique : tes divisions meurent d'attrition dans le désert."
      ]
    },

    /* ===================== FRANCE ===================== */
    "france": {
      name: "France (République française)",
      file: "france.html",
      flag: "france",
      ideology: "democracy", ideologyLabel: "Démocratique",
      leader: "Albert Lebrun",
      difficulty: 4,
      accent: "#6f8fd0",
      tagline: "Tenir 1940 : industrie correcte, mais instabilité politique et l'épée de Damoclès allemande.",
      overview:
        "La France est le défi défensif du jeu : industrie et armée de départ correctes, mais un gouvernement désuni (esprit national handicapant, faible PP et stabilité) et la menace allemande directe en 1940. Ton objectif réaliste : survivre à l'invasion. La clé n'est pas la ligne Maginot (que l'IA contourne) mais de FORTIFIER les Ardennes et la frontière belge — exactement là où la Wehrmacht perce historiquement — et de garder une réserve mobile pour colmater. Tiens jusqu'à l'épuisement allemand à l'est, puis contre-attaque avec le Royaume-Uni et les USA.",
      strengths: [
        "Industrie et armée de départ honorables (meilleures que l'Italie).",
        "Ligne Maginot existante : un flanc est déjà solide.",
        "Empire colonial + alliés (Royaume-Uni, Petite Entente possible).",
        "Si tu survis à 1940, l'Axe est condamné à terme sur deux fronts."
      ],
      weaknesses: [
        "Gouvernement désuni (Disjointed Government) : faible PP, stabilité basse, malus.",
        "Doctrine de départ défensive et lente ; commandement médiocre.",
        "L'IA allemande perce par les Ardennes / la Belgique — pas par la Maginot.",
        "Risque d'instabilité politique (voire guerre civile) si tu gères mal le PP."
      ],
      start: [
        "Menace directe : l'invasion allemande arrive vers mai 1940. Tout ton jeu prépare ce choc.",
        "Esprit national 'Gouvernement désuni' à résorber via focus pour débloquer ta politique.",
        "Maginot solide à l'est, MAIS la frontière belge et les Ardennes sont ton vrai point faible.",
        "Tu es allié au Royaume-Uni : coordonne ta défense, ne compte pas seulement sur toi."
      ],
      focus: [
        { name: "Résorber l'instabilité politique (Gouvernement désuni)", why: "Récupère du PP et de la stabilité : sans ça, tu es paralysé." },
        { name: "Branche industrielle + slots de recherche", why: "Renforce ta production et rattrape ton retard technologique." },
        { name: "Extension des fortifications (au-delà de la Maginot)", why: "Prépare la fortification des Ardennes / frontière belge — ton vrai bouclier." },
        { name: "Refonte de l'armée / doctrine", why: "Modernise une armée partie sur une doctrine défensive lente." },
        { name: "Conscription / mobilisation", why: "Élargis ton réservoir de manpower pour tenir un long front." },
        { name: "Coopération avec le Royaume-Uni / Petite Entente", why: "Sécurise tes alliances et un éventuel second front à l'est de l'Allemagne." },
        { name: "Branche aérienne / blindés", why: "Monte des chasseurs (contester le ciel) et une réserve blindée mobile." }
      ],
      research: [
        { cat: "Industrie + fortifications (priorité)", items: ["Construction (pour bâtir vite tes forts !)", "Industrie concentrée", "Outillage", "Génie / fortifications"] },
        { cat: "Armée", items: ["Infanterie + armes d'infanterie", "Chars moyens (réserve mobile)", "Antichar (vital contre les Panzers)", "Artillerie"] },
        { cat: "Air", items: ["Chasseurs (contester la Luftwaffe)", "CAS", "Moteurs"] },
        { cat: "Soutien", items: ["Radar", "Logistique", "Chiffrement"] }
      ],
      construction: [
        { phase: "1936 → 1938 : ÉCONOMIE + FORTS", items: ["Usines civiles d'abord.", "COMMENCE TÔT les forts sur les Ardennes et la frontière belge (longs à construire !).", "Infrastructure si besoin."] },
        { phase: "1938 → 1940 : DÉFENSE", items: ["Continue/termine la ligne fortifiée Ardennes-Belgique (niveau élevé).", "Usines militaires : stocke équipement + antichar.", "DCA sur Paris et le nord industriel."] },
        { phase: "1940 : RÉSISTER", items: ["Aérodromes dans le nord pour ta chasse.", "Renforce les secteurs sous pression.", "Garde des réserves construites derrière le front."] }
      ],
      templates: [
        { name: "Infanterie de fort", role: "Tenir la ligne fortifiée", width: "20", line: ["9× Infanterie", "1× Artillerie"], support: ["Génie (bonus de fort !)", "Artillerie de soutien", "Antichar", "DCA"], note: "Le génie augmente l'effet des forts. Antichar indispensable contre les Panzers. Spam sur Ardennes/Belgique." },
        { name: "Char moyen (réserve mobile)", role: "Colmater & contre-attaquer", width: "30-35", line: ["8-10× Char moyen", "4-6× Mécanisé/Motorisé"], support: ["Génie", "DCA", "Logistique", "Recon"], note: "Garde 6-12 de ces divisions en réserve derrière le front pour boucher toute percée et contre-encercler." },
        { name: "Infanterie de ligne", role: "Reste du front", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie", "DCA", "Recon"], note: "Pour les secteurs moins fortifiés et l'appui général." }
      ],
      doctrines: {
        land: "Grand plan de bataille (bonus défensifs + planification) ou Force de feu supérieure. La défense est ta priorité absolue en 1940.",
        air: "Intégrité opérationnelle : conteste au moins le ciel pour limiter le CAS allemand sur tes lignes.",
        navy: "Marine secondaire : protège la Méditerranée avec les Britanniques, n'investis pas lourd."
      },
      war: [
        { phase: "1936-39", title: "Préparer le mur", text: "Résorbe l'instabilité, monte l'industrie, et SURTOUT fortifie les Ardennes et la frontière belge. Constitue une réserve blindée. Chaque fort posé tôt compte." },
        { phase: "Mai 1940", title: "Le choc — tenir les Ardennes", text: "L'Allemagne tente le Sichelschnitt par les Ardennes/Sedan. Si tu as fortifié et placé tes divisions d'antichar là, la percée échoue. Bouche immédiatement tout enfoncement avec ta réserve blindée." },
        { phase: "1940-41", title: "Stabiliser le front", text: "Une fois l'assaut initial brisé, le front se fige. Tiens, use l'Allemagne, garde ta supériorité défensive. Coordonne avec le corps expéditionnaire britannique." },
        { phase: "1942+", title: "Contre-offensive alliée", text: "Quand l'URSS et les USA pèsent sur l'Allemagne, passe à l'offensive avec tes blindés et tes alliés. Pousse vers le Rhin pendant que l'Axe s'effondre." }
      ],
      tips: [
        "LA leçon France : fortifie les ARDENNES et la frontière belge, pas seulement la Maginot. C'est là que l'IA perce.",
        "Mets de l'antichar dans tes divisions de défense : les Panzels percent les divisions sans piercing.",
        "Commence les forts dès 1936 : ils sont lents à construire, tu n'auras pas le temps si tu attends.",
        "Garde 6-12 divisions blindées en réserve mobile pour colmater toute percée immédiatement."
      ],
      pitfalls: [
        "Tout miser sur la Maginot et laisser les Ardennes/Belgique faibles → percée allemande classique.",
        "Étaler ton armée uniformément sans réserve mobile : un seul trou et c'est l'encerclement.",
        "Ignorer la stabilité/PP : tu te retrouves paralysé, voire en crise politique interne.",
        "Sous-estimer le timing : commencer les forts en 1939 = trop tard pour qu'ils soient prêts."
      ]
    }
  },

  /* ===================== GUIDES GÉNÉRAUX ===================== */
  general: {

    "templates": {
      title: "Templates de divisions & Combat Width",
      file: "templates.html",
      icon: "🪖",
      intro: "Tout commence par la largeur de combat (combat width) et la composition. Voici la méta stable depuis No Step Back, à jour pour le patch 1.19 (avec la nouvelle ligne Regimental Support).",
      sections: [
        { h: "La méta du Combat Width", p:
          "La largeur de combat d'une province détermine combien de largeur de division peut combattre avant les pénalités de surcharge. La règle d'or actuelle :",
          list: [
            "16 / 18 / 20 : infanterie polyvalente (défense ~12-15w, attaque ~20w). Le standard.",
            "25 : montagnards/marines pour les terrains à faible largeur (montagne, marais).",
            "35 / 36 / 37 : chars et grandes divisions. 35 est la dernière largeur sans grosse pénalité en Russie.",
            "Évite les divisions trop larges qui débordent : attaque toujours avec assez de divisions pour ne pas subir l'overstacking."
          ]
        },
        { h: "Infanterie — le cheval de bataille", p:
          "Deux variantes selon ton industrie :",
          list: [
            "Défense (20w) : 9× Infanterie + 1× Artillerie. Bon marché, à spammer.",
            "Attaque/polyvalent (18-20w) : 7× Infanterie + 2× Artillerie pour plus de soft attack.",
            "Supports clés : Génie (défense/terrain), Artillerie de soutien (soft attack), DCA (anti-air + anti-blindé léger), Recon, Logistique.",
            "Astuce : 1 seul bataillon d'antichar dans une division d'infanterie suffit à la rendre piercing contre les blindés ennemis."
          ]
        },
        { h: "Chars — percée & encerclement", p:
          "Les blindés sont ton outil d'encerclement (Kessel). Vise ~35-40w :",
          list: [
            "Composition type : 10-13× Char moyen + 5-6× Mécanisé/Motorisé (pour suivre la vitesse).",
            "Supports : Génie d'assaut, Char lance-flammes moyen (bonus de terrain), DCA, Logistique, Recon blindée.",
            "Garde l'organisation (org) au-dessus de 30 : sinon tes chars se font repousser malgré la puissance.",
            "Ajoute 1 chasseur de chars moyen si tu affrontes beaucoup de blindés ennemis (piercing)."
          ]
        },
        { h: "Designs de char (à jour)", p:
          "Le design optimal dépend solo vs multi, mais des principes constants :",
          list: [
            "Char moyen solo (vs IA) : tourelle 3 hommes, obusier moyen, 2× mitrailleuse lourde, maintenance facile → max soft attack.",
            "Char moyen multi : canon moyen pour le piercing/hard attack contre les divisions joueur.",
            "Chasseur de chars : superstructure fixe, canon lourd amélioré → max piercing + max armure.",
            "Char lance-flammes (support) : minimaliste, vitesse calée sur le mécanisé (8 km/h) → bonus d'attaque de terrain."
          ]
        },
        { h: "Designs d'avion (à jour)", p:
          "Garde tes avions simples et nombreux : un avion bon marché survit aussi bien à la DCA divisionnaire qu'un avion cher.",
          list: [
            "Chasseur : moteur récent + armement lourd, réservoirs largables pour la portée. Priorité n°1 : la supériorité aérienne.",
            "CAS (appui rapproché) : petit fuselage, 3× points de bombe, freins de piqué → meilleur rapport coût/dégâts.",
            "Bombardier naval : torpille moyenne, moteur récent, flotteurs/portée → moitié en patrouille navale, moitié en frappe navale.",
            "Bombardier stratégique : seulement si tu veux raser l'industrie ennemie (coûteux)."
          ]
        },
        { h: "Nouveautés 1.19 : Regimental Support", p:
          "Le patch 1.19 ajoute une ligne « Regimental Support » au concepteur de division (12 compagnies, débloquées par techs, synergie avec les doctrines). Pense à l'intégrer dans tes templates : c'est de la flexibilité tactique en plus. Plusieurs bonus de doctrine ont aussi été nerfés (Shoot & Scoot org max +10→+5, Breaking Out soft attack +20%→+15%, artillerie de soutien +10%→+5%) : réévalue tes choix de doctrine en conséquence.",
          list: []
        }
      ]
    },

    "construction": {
      title: "Ordre de construction & Économie",
      file: "construction.html",
      icon: "🏭",
      intro: "L'économie se gagne avant la guerre. Le principe : les usines civiles se rentabilisent dans le temps (elles construisent tout le reste), donc on en empile tôt, puis on bascule vers le militaire à l'approche de la guerre.",
      sections: [
        { h: "Le principe de base", p:
          "Une usine civile construite tôt « se rembourse » et génère de la valeur composée pendant des années. Une usine militaire ne sert que si la guerre est proche. D'où la règle :",
          list: [
            "Si la guerre est à plus d'un an : construis des usines CIVILES (et raffineries).",
            "À l'approche de la guerre (~1 an) : bascule vers les usines MILITAIRES pour stocker de l'équipement.",
            "Majeures : grosso modo civiles 1936→1938, puis militaires 1938→1939.",
            "Adapte selon le pays : USA empile civil très longtemps, l'Allemagne bascule plus tôt."
          ]
        },
        { h: "Ordre de priorité général", p:
          "Un ordre fiable pour la plupart des majeures :",
          list: [
            "1. Usines civiles (jusqu'à la bascule guerre).",
            "2. Infrastructure UNIQUEMENT dans les états à 4+ slots libres ou faible infra (sinon inutile).",
            "3. Raffineries de carburant / caoutchouc synthétique si tu manques de ressources (Allemagne, Japon, Italie).",
            "4. Usines militaires (à l'approche de la guerre).",
            "5. Chantiers navals (pour les puissances navales : USA, Japon, UK — à monter tôt car lents à produire).",
            "6. Soutien : DCA (anti-bombardement), aérodromes, ports, radar selon les besoins."
          ]
        },
        { h: "Les lois économiques", p:
          "Tes lois multiplient le rendement de tes usines. Monte-les dès que possible :",
          list: [
            "Économie : passe vers Mobilisation partielle → Économie de guerre → Mobilisation totale au fil de la tension/guerre.",
            "Commerce : Marché libre (par défaut) donne plus de rendement d'usine ; le commerce limité protège tes ressources. Arbitre selon tes besoins.",
            "Conscription : monte le niveau pour libérer du manpower quand tu lèves de grandes armées.",
            "Les USA et autres démocraties doivent d'abord lever les lois de neutralité par focus."
          ]
        },
        { h: "Ressources & raffineries", p:
          "Le carburant et le caoutchouc bloquent l'aviation et les blindés. Pour les pays pauvres en ressources :",
          list: [
            "Allemagne / Japon / Italie : construis des raffineries synthétiques tôt (caoutchouc surtout).",
            "Le pétrole capturé (Caucase, Indes néerlandaises) est un objectif stratégique majeur.",
            "Le commerce permet d'acheter des ressources contre des usines civiles : surveille ce ratio.",
            "Stocke du carburant via les réservoirs avant les grandes offensives aériennes/blindées."
          ]
        },
        { h: "Soutien défensif", p:
          "Une fois la guerre lancée, n'oublie pas l'infrastructure défensive :",
          list: [
            "DCA dans les états industriels clés : réduit fortement les dégâts des bombardiers stratégiques.",
            "Forts : surtout pour les défenseurs (France sur les Ardennes, URSS sur les points clés). Commence TÔT, c'est lent.",
            "Radar : énorme bonus pour la défense aérienne et la détection navale (UK surtout).",
            "Améliore les chemins de fer + nœuds de ravitaillement pour soutenir un front mouvant (URSS, fronts profonds)."
          ]
        }
      ]
    },

    "recherche": {
      title: "Priorités de recherche",
      file: "recherche.html",
      icon: "🔬",
      intro: "Tes slots de recherche sont rares : chaque choix compte. La règle universelle — l'industrie d'abord, parce qu'elle multiplie tout le reste.",
      sections: [
        { h: "L'industrie avant tout", p:
          "Les technologies industrielles se composent : prises tôt, elles augmentent ta production tout le reste de la partie. Priorité quasi systématique sur un slot dédié :",
          list: [
            "Industrie concentrée vs dispersée : concentrée = plus de rendement (idéal si tu n'es pas bombardé : Allemagne, USA, URSS profonde). Dispersée = plus résiliente aux bombardements (UK, fronts exposés).",
            "Construction : accélère TOUT ce que tu bâtis. 2-3 niveaux tôt sont excellents.",
            "Outillage (machine tools) : rend tes lignes de production plus efficaces.",
            "Raffinage : carburant + caoutchouc pour les pays pauvres en ressources."
          ]
        },
        { h: "Slots de recherche supplémentaires", p:
          "Plus de slots = plus d'avance partout. La plupart des majeures peuvent en débloquer via focus et via une tech d'électronique :",
          list: [
            "Priorise les focus qui donnent des slots de recherche tôt (Allemagne, URSS, USA en ont de bons).",
            "L'électronique / les ordinateurs débloquent aussi des slots et boostent la recherche.",
            "Chiffrement / déchiffrement : avantage en combat (terrestre, naval, aérien) souvent sous-estimé."
          ]
        },
        { h: "Priorités militaires selon ton plan", p:
          "Après l'industrie, concentre-toi sur ton arme principale plutôt que de tout disperser :",
          list: [
            "Puissance terrestre (Allemagne, URSS, France) : chars moyens, infanterie, artillerie, antichar.",
            "Puissance aérienne : chasseurs d'abord (supériorité), puis CAS. Les moteurs aéronautiques sont transversaux.",
            "Puissance navale (USA, Japon, UK) : porte-avions + aviation embarquée, escortes (destroyers/sonar), radar naval.",
            "N'oublie pas la doctrine (terrestre/air/navale) : ses bonus valent plusieurs niveaux d'équipement."
          ]
        },
        { h: "Erreurs fréquentes", p:
          "Ce qui plombe une partie côté recherche :",
          list: [
            "Négliger l'industrie au profit d'équipement : tu produis peu, tu perds la guerre de production.",
            "Tout rechercher un peu : tu n'es bon nulle part. Spécialise-toi.",
            "Oublier la doctrine : c'est souvent le meilleur retour sur investissement du jeu.",
            "Retarder les slots de recherche : chaque slot pris tôt compose sur toute la partie."
          ]
        }
      ]
    },

    "doctrines": {
      title: "Doctrines (terre / air / mer)",
      file: "doctrines.html",
      icon: "📜",
      intro: "Les doctrines donnent des bonus passifs énormes. On en choisit une par catégorie (terre, air, mer) et on s'y tient. Voici quoi prendre selon ton style — avec les nerfs du patch 1.19 en tête.",
      sections: [
        { h: "Doctrines terrestres", p:
          "Quatre grandes voies, chacune avec un style :",
          list: [
            "Force de feu supérieure (Superior Firepower) : max dégâts (artillerie/soutien), divisions plus petites et meurtrières. Excellente en solo, idéale pour USA/Italie/économies riches.",
            "Guerre mobile (Mobile Warfare) : blitzkrieg — percée, org et vitesse blindée. Allemagne historique, joueurs offensifs avec beaucoup de chars.",
            "Assaut de masse (Mass Assault → Deep Battle) : régénération de manpower + grands encerclements. La doctrine de l'URSS / des pays à fort manpower.",
            "Grand plan de bataille (Grand Battleplan) : bonus de planification + débarquements. UK / France défensive / amateurs d'opérations préparées."
          ]
        },
        { h: "Doctrines aériennes", p:
          "Choisis selon que tu veux le ciel tactique ou raser l'industrie ennemie :",
          list: [
            "Intégrité opérationnelle : chasseurs plus durables, supériorité aérienne tactique. Le défaut polyvalent pour couvrir tes fronts.",
            "Destruction stratégique : bonus aux bombardiers stratégiques et à l'agence — pour écraser l'industrie/le ciel adverse (USA, UK).",
            "Combat aérien rapproché / Bataille de masse : selon ton focus chasse vs bombardement de zone.",
            "Dans tous les cas : la supériorité aérienne au-dessus de tes batailles terrestres décuple ton CAS et ta défense."
          ]
        },
        { h: "Doctrines navales", p:
          "Deux grandes écoles selon ta flotte :",
          list: [
            "Frappe de base (Base Strike) : doctrine porte-avions — domine par l'aviation embarquée. USA et Japon par excellence.",
            "Suprématie navale (Fleet in Being) : flotte de surface lourde (cuirassés/croiseurs). Adaptée à une Royal Navy classique.",
            "Loup des mers (Trade Interdiction) : guerre des convois aux sous-marins — étrangler l'ennemi (Allemagne anti-UK).",
            "Choisis en fonction de tes navires de départ et de ce que tu veux construire."
          ]
        },
        { h: "Changements 1.19 à connaître", p:
          "Le patch 1.19 a rééquilibré plusieurs bonus de doctrine. À garder en tête en choisissant ta voie :",
          list: [
            "Shoot & Scoot : org max réduite de +10 à +5.",
            "Breaking Out : soft attack à l'échelle de l'armée de +20% à +15%.",
            "Integrated Support Batteries : soft attack de l'artillerie de soutien de +10% à +5%.",
            "Continuous Offensives gagne des percées blindées. Réévalue ta doctrine si tu te basais sur ces bonus."
          ]
        }
      ]
    },

    "mecaniques": {
      title: "Mécaniques & nouveautés 1.19",
      file: "mecaniques.html",
      icon: "🆕",
      intro: "Le patch 1.19 « Thunder at our Gates » (juin 2026) introduit plusieurs systèmes. Voici l'essentiel à connaître, plus les mécaniques de base à maîtriser.",
      sections: [
        { h: "Nouveautés du patch 1.19", p:
          "Les ajouts marquants de « Thunder at our Gates » :",
          list: [
            "Élections démocratiques : un nouveau système électoral (introduit avec l'Australie) pour les nations démocratiques.",
            "QG d'armée (Army HQs) : déploie des QG sur le terrain pour donner des ordres spécifiques et buffer tes armées.",
            "Généraux → capitaines de navire : tes généraux peuvent être promus pour commander des flottes, avec un système de médailles.",
            "Ligne Regimental Support au concepteur de division (12 compagnies, synergie doctrine).",
            "Nouveaux arbres de focus : Australie, Siam, Indes orientales néerlandaises.",
            "Naval : chance de base de Pearl Harbor réduite (améliorable par focus) ; nouvelles avaries critiques (moteur, réacteur)."
          ]
        },
        { h: "Combat terrestre — les bases", p:
          "Comprendre ces chiffres, c'est gagner ses batailles :",
          list: [
            "Largeur de combat : trop de largeur sur une province = pénalité de surcharge. Attaque sur plusieurs directions pour gagner de la largeur.",
            "Organisation (org) : c'est l'endurance au combat. Une division à 0 org bat en retraite. Les chars/mécanisés ont une bonne org.",
            "Soft attack vs hard attack : la soft frappe l'infanterie, la hard frappe les blindés. Équilibre selon l'ennemi.",
            "Armure vs perçage (piercing) : si ton armure > perçage ennemi, tu prends 50% de dégâts en moins. D'où l'intérêt de l'antichar."
          ]
        },
        { h: "Encerclements (la clé de la victoire)", p:
          "Tu ne gagnes pas en poussant un front de face, mais en encerclant :",
          list: [
            "Une division coupée de son ravitaillement perd son org et finit par capituler.",
            "Utilise des blindés rapides pour percer puis refermer derrière les lignes ennemies (Kessel / chaudron).",
            "Garde toujours une réserve mobile pour exploiter une percée ou colmater la tienne.",
            "Le ravitaillement (supply) limite combien de divisions tiennent dans une zone : ne surcharge pas tes propres lignes."
          ]
        },
        { h: "Air & Mer en bref", p:
          "Les deux dimensions qui décident des guerres terrestres et de projection :",
          list: [
            "Supériorité aérienne : au-dessus d'un front, elle booste ton CAS, protège tes troupes et révèle l'ennemi. Indispensable.",
            "Le CAS (appui rapproché) ajoute d'énormes dégâts à tes offensives terrestres si tu tiens le ciel.",
            "Suprématie navale : nécessaire pour tout débarquement et pour protéger tes convois. Les porte-avions dominent les batailles navales.",
            "Convois : le commerce et le ravitaillement outre-mer passent par des convois — protège-les des sous-marins (destroyers + sonar)."
          ]
        },
        { h: "Conseils transversaux pour bien jouer", p:
          "Quelques principes qui s'appliquent à tous les pays :",
          list: [
            "Industrie d'abord, armée ensuite : la production gagne les guerres longues.",
            "Spécialise-toi (une bonne arme) plutôt que de tout faire à moitié.",
            "Prépare ta guerre : déclare quand TON équipement et TON aviation sont prêts, pas avant.",
            "Encercle, ne pousse pas : c'est le cœur du système de combat de HOI4.",
            "Surveille le ravitaillement et le carburant : beaucoup d'offensives échouent par logistique, pas par combat."
          ]
        }
      ]
    },

    "r56": {
      title: "Spécificités du mod Road to 56",
      file: "r56.html",
      icon: "🛠️",
      intro: "Road to 56 (R56) est le mod overhaul le plus joué et le plus abonné du Workshop HOI4. C'est du « vanilla+ » : il garde les mécaniques de base mais étend énormément le contenu. Compatible avec le patch 1.19. Voici ce qui change — et ce qui reste identique.",
      sections: [
        { h: "Qu'est-ce que Road to 56 ?", p:
          "Un mod communautaire (GitHub public, multi-auteurs) qui prolonge et enrichit le jeu sans en casser les fondations.",
          list: [
            "Installation : abonne-toi à « The Road to 56 » sur le Steam Workshop, active-le dans le lanceur.",
            "Compatible avec la version actuelle (1.19) — les mods suivent les patchs, vérifie qu'il est à jour.",
            "Règles de partie (gamerules) au lancement : tu peux notamment réactiver certains arbres vanilla (ex. l'arbre allemand d'origine).",
            "Réputé bien équilibré : beaucoup de pays gagnent de l'industrie via leurs focus, donc les majeures sont plus dures à envahir qu'en vanilla."
          ]
        },
        { h: "Les grandes différences avec le vanilla", p:
          "Ce que R56 ajoute par-dessus le jeu de base :",
          list: [
            "Timeline prolongée jusqu'en 1956 (et technologies jusqu'à ~1959) : nouvel onglet de spécialisation / mécanisation, équipement et avions de fin de partie en plus.",
            "Une doctrine terrestre SUPPLÉMENTAIRE par rapport aux quatre du vanilla, et plus d'options d'avions.",
            "Nouvelles lois gouvernementales dans l'onglet pays et un système d'expérience des troupes.",
            "Équipement de soutien révisé : des unités jusque-là oubliées (troupes de choc motorisées/mécanisées, méharistes, artillerie-fusée motorisée) profitent enfin des améliorations.",
            "Beaucoup de corrections de bugs et améliorations de l'IA par rapport au jeu de base."
          ]
        },
        { h: "Arbres de focus étendus", p:
          "Le cœur de R56 : des arbres de focus neufs ou retravaillés pour presque toutes les nations.",
          list: [
            "Les 7 majeures ont des arbres élargis : plus de focus d'industrie/recherche et beaucoup plus de chemins alt-history.",
            "Allemagne : refonte monarchiste (restauration Wilhelm IV / Ludwig Beck), Royaumes allemands avec cores et arbre militaire partagé, focus marine de Canaris, Reichskommissariats, voies secrètes.",
            "Mineures et seigneurs de guerre chinois fortement étoffés : la Chine et de nombreux petits pays deviennent bien plus intéressants.",
            "Nombreuses nations « libérables » supplémentaires et modificateurs de difficulté étendus."
          ]
        },
        { h: "Ce qui NE change PAS (très important)", p:
          "R56 ne touche presque pas au moteur de combat ni à l'économie de base. Donc tes réflexes vanilla restent valables :",
          list: [
            "La méta du combat width (16/18/20 infanterie, 25 montagne/marais, 35-37 chars) est identique.",
            "Les principes de design de divisions, de chars et d'avions ne changent pas.",
            "L'ordre de construction (usines civiles → militaires avant la guerre) reste le même.",
            "La priorité de recherche (industrie d'abord) est inchangée.",
            "→ Les guides Templates, Construction, Recherche et Doctrines de ce site s'appliquent aussi en R56."
          ]
        },
        { h: "Conseils pour bien débuter en R56", p:
          "Comment aborder le mod quand on vient du vanilla :",
          list: [
            "Commence par une majeure que tu connais déjà : le gameplay de base est familier, seuls les focus changent.",
            "Profite de l'industrie supplémentaire des focus pour planifier une économie un peu plus ambitieuse.",
            "La timeline 1956 récompense le fait de tenir et de monter en technologie : les parties longues sont viables.",
            "Explore les chemins alt-history pour le fun, mais les chemins historiques fonctionnent toujours très bien.",
            "Attends-toi à des ennemis (même mineurs) plus solides qu'en vanilla : prépare mieux tes guerres."
          ]
        }
      ]
    },

    "marine": {
      title: "Guide de la marine",
      file: "marine.html",
      icon: "⚓",
      intro: "La marine décide du contrôle des mers : débarquements, protection des convois, blocus. Souvent négligée, elle est pourtant indispensable aux puissances navales (USA, Japon, Royaume-Uni) et utile à tous. Voici l'essentiel : types de navires, designs, flottes, combat, débarquements et guerre des convois.",
      sections: [
        { h: "Les types de navires et leurs rôles", p:
          "Une flotte équilibrée repose sur la complémentarité capitaux / écrans :",
          list: [
            "Porte-avions : le roi de la guerre navale moderne. Ses avions embarqués infligent l'essentiel des dégâts et frappent au-delà de l'horizon.",
            "Cuirassés & croiseurs de bataille (capitaux) : frappe lourde et blindage, mais coûteux et à protéger absolument.",
            "Croiseurs lourds : polyvalents (chasse aux croiseurs légers, raids, appui).",
            "Navires d'écran (croiseurs légers + destroyers) : protègent les capitaux des torpilles et sous-marins, repèrent l'ennemi.",
            "Sous-marins : furtifs et fragiles ; faits pour la guerre des convois (commerce raiding) et les embuscades.",
            "Règle d'or : ~3-4 navires d'écran par navire capital, sinon tes capitaux encaissent toutes les torpilles."
          ]
        },
        { h: "Designs de navires (à jour)", p:
          "Spécialise chaque coque selon son rôle :",
          list: [
            "Destroyer ASM (anti-sous-marin) : sonar + charges de profondeur + moteur. Bon marché, à produire en masse pour l'escorte et la chasse aux sous-marins.",
            "Destroyer d'écran : torpilles + un peu de DCA ; écran offensif et détection.",
            "Croiseur léger DCA : batteries antiaériennes pour protéger la flotte du CAS et de l'aéronavale ennemis.",
            "Croiseur lourd : canons lourds, blindage, radar — polyvalent.",
            "Cuirassé : canons lourds au maximum, blindage épais, DCA ; coûteux, pour la frappe lourde.",
            "Porte-avions : pont maximal (plus d'avions) + DCA + radar ; embarque de bons chasseurs ET bombardiers navals.",
            "Sous-marin : torpilles + furtivité (schnorchel) pour la guerre des convois.",
            "Avions navals : bombardier naval (mission Frappe navale) pour couler les flottes ; chasseur embarqué pour protéger tes porte-avions."
          ]
        },
        { h: "Composition de flotte (Task Forces)", p:
          "Organise tes navires en groupes spécialisés, et concentre ta force principale :",
          list: [
            "Flotte de porte-avions : 2-4 porte-avions + quelques cuirassés/croiseurs lourds + BEAUCOUP d'écrans (ratio 3-4 écrans par capital). C'est ton poing de frappe.",
            "Groupe de surface : cuirassés + croiseurs + écrans (si tu n'as pas de porte-avions).",
            "Meutes de sous-marins (wolfpacks) : 5-10 sous-marins en patrouille sur les routes de convois ennemies.",
            "Flottes d'escorte : destroyers ASM + 1-2 croiseurs légers DCA pour protéger TES convois.",
            "Concentre ta flotte principale en UNE force : combattre en plusieurs petits groupes = se faire détruire en détail."
          ]
        },
        { h: "Le combat naval — comment ça marche", p:
          "Comprendre ces mécaniques évite les désastres :",
          list: [
            "Détection : il faut d'abord trouver l'ennemi (patrouille, radar, avions de reconnaissance) avant de l'engager efficacement.",
            "Écran (screening) : tes capitaux ne sont protégés que si tu as assez d'écrans ; sinon ils prennent torpilles et attaques sous-marines de plein fouet.",
            "Porte-avions : leurs avions font l'essentiel des dégâts à distance — la supériorité aérienne navale est souvent décisive.",
            "Positionnement : amiral, doctrine et avantage de position déterminent qui frappe en premier et le plus fort.",
            "Réparation & carburant : garde des chantiers pour réparer et du carburant en stock ; une flotte en panne sèche ne sert à rien."
          ]
        },
        { h: "Suprématie navale & débarquements", p:
          "Tout débarquement repose sur le contrôle de la mer ET du ciel :",
          list: [
            "La suprématie navale dans une zone maritime est nécessaire pour débarquer et pour faire passer tes convois en sécurité.",
            "Pour débarquer : des marines (bonus amphibie), assez de transports (technologie de débarquement), la suprématie navale sur la route, et la supériorité aérienne au-dessus de la plage.",
            "Escorte toujours l'invasion avec ta flotte ; ne débarque jamais sans contrôler mer et ciel.",
            "Le nombre de divisions par débarquement est limité par ta technologie et ta planification : prépare l'opération à l'avance."
          ]
        },
        { h: "Guerre des convois & lutte anti-sous-marine", p:
          "Les sous-marins peuvent étrangler une nation maritime :",
          list: [
            "Les sous-marins ennemis coulent tes convois (ravitaillement, commerce, troupes outre-mer) et t'asphyxient lentement.",
            "Défense ASM : destroyers avec sonar + charges de profondeur, patrouilles aériennes (aéronavale / avions ASM), radar, et escortes de convois.",
            "En attaque (ex. Allemagne contre le Royaume-Uni) : meutes de sous-marins furtifs sur les routes de l'Atlantique pour couper le ravitaillement.",
            "Surveille tes pertes de convois : si elles grimpent, renforce immédiatement les escortes et les patrouilles."
          ]
        },
        { h: "Doctrines navales & conseils", p:
          "Choisis ta doctrine selon ta flotte, et retiens ces principes :",
          list: [
            "Frappe de base (Base Strike) : doctrine porte-avions — domine par l'aviation embarquée (USA, Japon).",
            "Suprématie navale / Fleet in Being : flotte de surface lourde (cuirassés) — Royal Navy classique.",
            "Loup des mers (Trade Interdiction) : sous-marins — étrangler le commerce ennemi (Allemagne anti-UK).",
            "Couverture aérienne obligatoire : n'engage jamais ta flotte sous l'aéronavale ennemie sans tes propres chasseurs/porte-avions.",
            "Concentre, répare, choisis tes batailles : une flotte regroupée et reposée bat une flotte dispersée et fatiguée."
          ]
        }
      ]
    }
  },

  generalOrder: {
    vanilla: ["templates", "construction", "recherche", "doctrines", "marine", "mecaniques"],
    r56:     ["templates", "construction", "recherche", "doctrines", "marine", "r56"]
  },

  orderR56: ["allemagne", "urss", "usa", "royaume-uni", "japon", "italie", "france"],

  countriesR56: {

    "allemagne": {
      name: "Allemagne (Reich allemand)", file: "allemagne.html", flag: "allemagne",
      ideology: "fascism", ideologyLabel: "Fasciste", leader: "Adolf Hitler", difficulty: 2, accent: "#9aa3ad",
      tagline: "R56 : l'arbre allemand le plus riche du jeu — historique nazi, restauration monarchiste, voies secrètes et Royaumes allemands.",
      overview:
        "En Road to 56, l'Allemagne reste la meilleure majeure pour apprendre, mais son arbre de focus est démultiplié. Le squelette historique est intact (réarmer, Anschluss, Sudètes, Tchéquie, Pologne, France, URSS), mais R56 ajoute une refonte monarchiste complète (restauration de Wilhelm IV avec Ludwig Beck), les Royaumes allemands avec leurs cores et un arbre militaire partagé, des focus marine pour Canaris, les Reichskommissariats sur d'autres voies, et des chemins secrets de fin de partie. Avec plus de focus d'industrie et la timeline 1956, tu peux pousser ta technologie bien plus loin (jets, blindés avancés).",
      strengths: [
        "Industrie de départ massive, encore renforcée par les focus économiques étendus de R56.",
        "Arbre de focus le plus profond du mod : historique + monarchiste + voies secrètes.",
        "Recherche en avance + timeline 1956 = accès à l'équipement le plus avancé du jeu.",
        "Blindés et aviation d'élite ; doctrine Mobile Warfare (et la doctrine R56 supplémentaire)."
      ],
      weaknesses: [
        "Toujours étranglée par le caoutchouc/pétrole : raffineries indispensables.",
        "Risque de guerre sur deux fronts (France/URSS).",
        "L'IA R56 est plus solide : France et URSS résistent mieux qu'en vanilla.",
        "Marine faible au départ (la branche Canaris aide un peu, mais reste secondaire)."
      ],
      start: [
        "~70 usines au départ (≈32 civiles, 28 militaires) et 30 divisions — un mastodonte industriel.",
        "Calendrier de guerre identique au vanilla : la Pologne déclenche tout en sept. 1939.",
        "Choix structurant R56 : rester sur la voie nazie historique OU basculer monarchiste (Wilhelm IV/Beck).",
        "Gamerule possible : revenir à l'arbre allemand vanilla si tu préfères."
      ],
      focus: [
        { name: "Rhénanie + branche armée", why: "Démarrage identique au vanilla : remilitarise et lance les bonus militaires." },
        { name: "Économie étendue R56 (Plan de 4 ans++)", why: "R56 ajoute des focus industriels : empile usines civiles et bonus de construction." },
        { name: "Anschluss → Sudètes → Tchécoslovaquie", why: "Annexions sans guerre, comme en vanilla : industrie + manpower gratuits." },
        { name: "Choisir ta grande voie (historique nazie OU monarchiste Wilhelm IV/Beck)", why: "R56 ouvre une restauration monarchiste complète avec Royaumes allemands et arbre militaire partagé. Engage-toi tôt." },
        { name: "Focus marine de Canaris (optionnel)", why: "R56 ajoute des focus navals : utile si tu veux contester la mer / faire Sea Lion." },
        { name: "Pacte avec l'URSS + Memel", why: "Sécurise l'est avant la Pologne." },
        { name: "Pologne (déclenche la guerre)", why: "Quand ton équipement et ton aviation sont prêts (idéalement été 1939)." },
        { name: "Branches de guerre / RKs / voies secrètes", why: "Plus tard : Reichskommissariats, guerre prolongée, technologies secrètes de fin de partie propres à R56." }
      ],
      research: [
        { cat: "Industrie (priorité absolue)", items: ["Industrie concentrée", "Construction", "Outillage", "Raffinage + caoutchouc synthétique"] },
        { cat: "Armée (timeline 1956)", items: ["Chars moyens puis lourds/avancés (R56 va plus loin)", "Onglet spécialisation/mécanisation R56", "Artillerie + antichar", "Génie + appui"] },
        { cat: "Air", items: ["Chasseurs (supériorité)", "CAS", "Jets de fin de partie (R56)", "Moteurs"] },
        { cat: "Soutien", items: ["Chiffrement / radar", "Mécanisation lourde si blitz"] }
      ],
      construction: [
        { phase: "1936 → mi-1938 : ÉCONOMIE", items: ["Usines civiles à fond (focus R56 amplifient le rendement).", "Raffineries synthétiques tôt (caoutchouc).", "Infra dans les états à faible infrastructure."] },
        { phase: "Mi-1938 → 1939 : MILITAIRE", items: ["Bascule vers usines militaires, gros stock avant la Pologne.", "Continue raffineries (pétrole pour air/blindés).", "Branche Canaris : quelques chantiers navals si tu vises la mer."] },
        { phase: "Guerre (jusqu'en 1956 possible)", items: ["DCA sur la Ruhr contre les bombardements.", "Aérodromes près des fronts.", "Économie de guerre + nouvelles lois R56."] }
      ],
      templates: [
        { name: "Infanterie de ligne", role: "Tenir / occuper", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Identique au vanilla. 9× infanterie pure si tu manques d'artillerie." },
        { name: "Panzer (chars moyens/avancés)", role: "Percée & encerclement", width: "35-40", line: ["10-13× Char moyen", "5-6× Mécanisé"], support: ["Génie d'assaut", "Char lance-flammes", "DCA", "Logistique", "Recon blindée"], note: "Org > 30. Avec la timeline 1956, passe aux blindés avancés en fin de partie. Ajoute 1 chasseur de chars vs blindés." },
        { name: "Division motorisée d'exploitation", role: "Refermer les poches", width: "35", line: ["6× Motorisé", "4× Char moyen"], support: ["Recon", "Logistique", "Génie"], note: "Rapide : ferme les chaudrons après la percée des Panzers." }
      ],
      doctrines: {
        land: "Guerre mobile (blitzkrieg) comme en vanilla. R56 ajoute une doctrine terrestre supplémentaire à explorer ; Force de feu supérieure reste excellente en solo.",
        air: "Intégrité opérationnelle ou Destruction stratégique. Priorité : supériorité aérienne sur tes fronts.",
        navy: "Secondaire ; la branche Canaris + Frappe sous-marine si tu investis dans la guerre commerciale."
      },
      war: [
        { phase: "1939", title: "Pologne", text: "Encerclement classique (nord + sud), capitulation rapide. L'URSS prend l'est via le pacte." },
        { phase: "1940", title: "France (Sichelschnitt)", text: "Perce par les Ardennes/Sedan et encercle en Belgique. Attention : l'IA française R56 est mieux préparée — masse bien tes blindés." },
        { phase: "1940-41", title: "Royaume-Uni ?", text: "Sea Lion possible si tu as investi dans la marine (Canaris) + supériorité aérienne. Sinon, sous-marins + bataille d'Angleterre, puis l'est." },
        { phase: "1941+", title: "Barbarossa (jusqu'en 1956)", text: "Attaque fin juin. Encercle, surveille supply/hiver. L'URSS R56 est plus coriace : prévois une guerre plus longue, d'où l'intérêt de la timeline 1956 et des techs avancées." }
      ],
      tips: [
        "Engage-toi vite sur UNE grande voie (nazie ou monarchiste) : ne disperse pas tes focus.",
        "Les focus économiques R56 sont généreux : pousse l'industrie civile avant de basculer militaire.",
        "Timeline 1956 = la tech avancée (jets, blindés modernes) devient décisive si la guerre s'éternise.",
        "Garde de l'antichar dans ton infanterie face aux blindés soviétiques renforcés."
      ],
      pitfalls: [
        "Sous-estimer une IA R56 plus solide : prépare plus d'équipement qu'en vanilla.",
        "Foncer tout droit en URSS sans refermer les poches → effondrement de l'org.",
        "Négliger le caoutchouc : aviation et blindés bloqués.",
        "Mélanger les voies de l'arbre étendu et perdre du temps/PP."
      ]
    },

    "urss": {
      name: "Union soviétique (URSS)", file: "urss.html", flag: "urss",
      ideology: "communism", ideologyLabel: "Communiste", leader: "Joseph Staline", difficulty: 3, accent: "#d9645c",
      tagline: "R56 : le rouleau compresseur avec un arbre étendu — plus d'industrie, plus d'alt-history, une IA allemande plus dure à user.",
      overview:
        "En R56, l'URSS conserve sa recette — masse, espace, temps — mais avec un arbre de focus enrichi (plus de focus industriels, davantage de chemins alt-history) et des outils supplémentaires pour gérer les Grandes Purges. Ton objectif reste de survivre à Barbarossa puis d'inverser la guerre, mais l'Allemagne IA R56 est mieux équipée : prépare une industrie solide, un vrai mur d'infanterie et une aviation, et exploite la timeline 1956 si la guerre s'éternise.",
      strengths: [
        "Manpower colossal et profondeur stratégique gigantesque.",
        "Focus industriels R56 étendus : tu rattrapes ton retard plus vite.",
        "Doctrine Assaut de masse (Deep Battle) + la doctrine R56 supplémentaire.",
        "Chars défensifs (KV) et T-34 offensifs très solides."
      ],
      weaknesses: [
        "Esprit national des Grandes Purges à résorber (malus militaire de départ).",
        "Retard technologique initial.",
        "Frontière ouest immense à défendre sans laisser de trous.",
        "IA de l'Axe R56 plus performante : les premiers mois sont plus risqués."
      ],
      start: [
        "Barbarossa ~22 juin 1941 : toute ta partie 1936-41 prépare ce choc.",
        "Purges en cours : priorise les focus qui les referment.",
        "Expansions précoces possibles (Finlande, Baltes, Bessarabie), arbres R56 enrichis.",
        "Énorme manpower mais équipement en retard : industrie avant armée."
      ],
      focus: [
        { name: "Gérer les Grandes Purges", why: "Referme le malus militaire au plus tôt pour débloquer ton armée." },
        { name: "Plans quinquennaux (industrie étendue R56)", why: "Boosts d'usines civiles et de recherche, encore plus généreux qu'en vanilla." },
        { name: "Slots de recherche", why: "Indispensable pour rattraper la tech (industrie, chars, avions)." },
        { name: "Réformes de l'armée / corps des officiers", why: "Améliore tes bonus militaires avant 1941 (système d'XP des troupes R56)." },
        { name: "Voie politique (historique stalinienne OU alt-history R56)", why: "R56 ajoute des chemins alternatifs ; l'historique reste le plus simple et solide." },
        { name: "Ligne Staline / fortifications", why: "Prépare une défense en profondeur à l'ouest." },
        { name: "Branche industrie de guerre + aviation/blindés", why: "Bascule vers l'effort de guerre et monte chasseurs + T-34." }
      ],
      research: [
        { cat: "Industrie (priorité absolue)", items: ["Industrie concentrée", "Construction", "Outillage", "Raffinage"] },
        { cat: "Armée", items: ["Infanterie (ton mur)", "Chars moyens (T-34) puis avancés (1956)", "Artillerie + antichar", "Génie + logistique"] },
        { cat: "Air", items: ["Chasseurs (contester le ciel)", "CAS", "Moteurs"] },
        { cat: "Soutien", items: ["Radar / chiffrement", "Chemins de fer / logistique (immense front)"] }
      ],
      construction: [
        { phase: "1936 → 1939 : INDUSTRIE", items: ["Usines civiles à fond (focus R56 amplifient).", "Infrastructure dans l'Oural / l'est (produire en sécurité).", "Raffineries pour le carburant."] },
        { phase: "1939 → mi-1941 : ARMER", items: ["Bascule usines militaires : stocke un max d'équipement d'infanterie.", "Forts sur les points clés de la frontière ouest (défense en profondeur).", "Aérodromes en retrait."] },
        { phase: "Guerre : RÉSILIENCE", items: ["DCA sur les centres industriels.", "Améliore chemins de fer / ravitaillement.", "Reconstruis derrière la ligne : la profondeur est ton arme."] }
      ],
      templates: [
        { name: "Infanterie défensive (le mur)", role: "Tenir / saigner l'ennemi", width: "20", line: ["9× Infanterie", "1× Artillerie"], support: ["Génie", "Artillerie de soutien", "Antichar", "Recon"], note: "Spam massif. Antichar clé contre les Panzers R56 renforcés." },
        { name: "Char lourd défensif (KV)", role: "Bouchon imprenable", width: "30-35", line: ["6× Char lourd", "4× Mécanisé", "2× Char lourd artillerie"], support: ["Génie", "DCA", "Logistique"], note: "Armure très élevée = l'IA ne perce pas. Place-les sur les points faibles." },
        { name: "Char moyen offensif (T-34)", role: "Contre-attaque & encerclement", width: "35", line: ["10× Char moyen", "6× Mécanisé"], support: ["Génie d'assaut", "Char lance-flammes", "DCA", "Logistique", "Recon"], note: "Réserve mobile dès 1942 sous tes meilleurs généraux (Joukov, Koniev)." }
      ],
      doctrines: {
        land: "Assaut de masse (Deep Battle) : la doctrine soviétique. R56 rééquilibre certaines branches (Mass Mobilization légèrement nerfée, Asymmetrical Warfare buffée) et ajoute une doctrine supplémentaire à étudier.",
        air: "Intégrité opérationnelle pour des chasseurs durables.",
        navy: "Négligeable : guerre terrestre."
      },
      war: [
        { phase: "1939-40", title: "Expansion préparatoire", text: "Baltes, Bessarabie, guerre d'Hiver contre la Finlande (mieux défendue en R56 : prépare-toi). Repousse ta ligne vers l'ouest." },
        { phase: "Juin 1941", title: "Encaisser Barbarossa", text: "Recule en bon ordre, garde une ligne continue, évite les chaudrons. Laisse l'Axe s'étirer et perdre son ravitaillement." },
        { phase: "Hiver 1941-42", title: "Stabiliser", text: "Hiver + attrition frappent l'Axe. Stabilise, reconstitue stocks et divisions blindées." },
        { phase: "1942-56", title: "Rouleau compresseur", text: "Contre-offensives avec T-34 concentrés, encerclements massifs (Stalingrad). La timeline 1956 te laisse monter en tech si la guerre dure." }
      ],
      tips: [
        "Priorité 1936-41 : industrie + refermer les Purges + slots de recherche.",
        "Mur continu obligatoire : un seul trou = chaudron de 30 divisions.",
        "Réserve mobile de chars derrière le front pour colmater et contre-encercler.",
        "Aviation indispensable : sans chasseurs, le CAS de l'Axe déchire ton infanterie."
      ],
      pitfalls: [
        "Défendre chaque province → encerclements massifs dès les premières semaines.",
        "Négliger les Purges → armée handicapée en pleine guerre.",
        "Tout miser sur les chars trop tôt : fais d'abord le mur d'infanterie.",
        "Oublier le ravitaillement : tes offensives s'essoufflent sans chemins de fer."
      ]
    },

    "usa": {
      name: "États-Unis (USA)", file: "usa.html", flag: "usa",
      ideology: "democracy", ideologyLabel: "Démocratique", leader: "Franklin D. Roosevelt", difficulty: 2, accent: "#5aa0d8",
      tagline: "R56 : le géant industriel avec un arbre élargi — plus d'alt-history et une timeline 1956 idéale pour le marathon américain.",
      overview:
        "En R56, les USA restent le marathon industriel du jeu, avec un arbre de focus enrichi (davantage d'options industrielles et de chemins alt-history, type MacArthur ou mouvements populistes). La recette ne change pas : empiler l'industrie civile, lever les lois de neutralité, monter une marine et une aviation écrasantes, puis intervenir dans le Pacifique (Pearl Harbor) et en Europe. La timeline 1956 convient parfaitement à ta montée en puissance lente mais inexorable.",
      strengths: [
        "Potentiel industriel n°1, encore boosté par les focus R56.",
        "Sécurité géographique totale : tu choisis tes guerres.",
        "Bon manpower + ressources abondantes ; Lend-Lease puissant.",
        "Timeline 1956 = ta montée en puissance devient imparable sur la durée."
      ],
      weaknesses: [
        "Lois de neutralité à lever (mobilisation faible au départ).",
        "Armée de terre minuscule en 1936.",
        "Projection sur deux océans : logistique navale cruciale.",
        "Entrée tardive : c'est un jeu de patience."
      ],
      start: [
        "Aucune menace directe : tout le temps de monter l'économie.",
        "Lois de neutralité actives : premier chantier politique.",
        "Pearl Harbor (déc. 1941) = déclencheur historique côté Japon.",
        "Arbre R56 : plus d'options démocrates historiques ET de voies alt-history."
      ],
      focus: [
        { name: "War Department / réorganisation militaire", why: "Lance les bonus militaires : tu pars de très bas." },
        { name: "Branche industrielle étendue (R56)", why: "Le cœur de ta partie : empile usines civiles puis militaires." },
        { name: "Slots de recherche", why: "Avec ton industrie, plus de slots = avance généralisée." },
        { name: "Lever les lois de neutralité", why: "Indispensable pour passer en économie mobilisée et intervenir." },
        { name: "Conscription / mobilisation", why: "Augmente ton réservoir de recrues." },
        { name: "Chantiers navals / branche marine", why: "Prépare la flotte du Pacifique (porte-avions surtout)." },
        { name: "Lend-Lease / aide aux Alliés", why: "Maintiens URSS et UK en vie pendant ta montée en puissance." },
        { name: "Voie d'intervention (Pacifique / Europe) ou alt-history", why: "Oriente ton entrée en guerre ; R56 ajoute des chemins alternatifs." }
      ],
      research: [
        { cat: "Industrie (priorité, longtemps)", items: ["Industrie concentrée", "Construction (plusieurs niveaux)", "Outillage", "Raffinage"] },
        { cat: "Marine (Pacifique)", items: ["Porte-avions + aviation embarquée", "Croiseurs / destroyers", "Sous-marins (optionnel)", "Radar naval"] },
        { cat: "Air", items: ["Chasseurs (terrestres + embarqués)", "CAS / bombardiers en piqué navals", "Bombardiers stratégiques", "Moteurs / jets (1956)"] },
        { cat: "Armée", items: ["Infanterie + marines", "Chars moyens puis avancés", "Artillerie + antichar"] }
      ],
      construction: [
        { phase: "1936 → 1941 : ÉCONOMIE PURE", items: ["Usines civiles à fond — tu as des années, capitalise.", "Chantiers navals en parallèle (la flotte est lente à sortir).", "Infrastructure où nécessaire."] },
        { phase: "1941 → guerre : ARMEMENT", items: ["Bascule partielle vers usines militaires (avions + équipement).", "Continue les chantiers navals (porte-avions = clé du Pacifique).", "Ports / aérodromes pour projeter."] },
        { phase: "Guerre : PROJECTION", items: ["Bases avancées sur les îles capturées.", "Flux constant d'équipement : ton avantage est la quantité.", "Économie de guerre totale une fois les lois levées."] }
      ],
      templates: [
        { name: "Infanterie", role: "Tenir & avancer", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Standard polyvalent ; ton industrie te permet l'artillerie partout." },
        { name: "Marines", role: "Débarquements amphibies", width: "18-20", line: ["7× Marines", "2× Artillerie"], support: ["Génie", "Artillerie", "DCA", "Recon"], note: "Pointe de l'island hopping et du Jour J. Forces spéciales (quota)." },
        { name: "Char moyen / avancé", role: "Percée en Europe", width: "35-40", line: ["10× Char moyen", "6× Mécanisé"], support: ["Génie d'assaut", "Char lance-flammes", "DCA", "Logistique", "Recon"], note: "Une fois débarqué, tes blindés écrasent une Wehrmacht déjà usée. Blindés avancés en fin de partie (1956)." }
      ],
      doctrines: {
        land: "Force de feu supérieure : LA doctrine américaine (dégâts max, idéale avec ton industrie). R56 ajoute une doctrine terrestre supplémentaire à tester.",
        air: "Destruction stratégique pour raser l'industrie ennemie ; Intégrité opérationnelle pour la supériorité tactique.",
        navy: "Frappe de base (Base Strike) : domine le Pacifique avec l'aviation embarquée."
      },
      war: [
        { phase: "1936-41", title: "Industrialisation", text: "Aucune guerre. Usines civiles, lois de neutralité, chantiers navals, Lend-Lease. Patience absolue." },
        { phase: "Déc. 1941", title: "Pearl Harbor / entrée en guerre", text: "Le Japon t'attaque (ou tu provoques l'entrée). Mobilisation à plein régime. Sécurise Hawaï, l'Australie, conteste la marine japonaise." },
        { phase: "1942-44", title: "Pacifique — Island hopping", text: "Domine la mer (porte-avions), supériorité aérienne île par île, débarque tes marines. Étrangle le Japon (sous-marins / aéronavale)." },
        { phase: "1943-56", title: "Europe — Jour J", text: "Avec le Royaume-Uni, masse les divisions et débarque en France/Italie. Course vers Berlin. La timeline 1956 te laisse finir même une guerre longue." }
      ],
      tips: [
        "Ne te précipite pas : chaque usine civile précoce se rentabilise des années.",
        "Construis tes porte-avions TÔT : longs à produire, ils décident du Pacifique.",
        "Le Lend-Lease maintient URSS/UK en vie et te donne XP/relations.",
        "Supériorité aérienne ET navale avant tout débarquement."
      ],
      pitfalls: [
        "Attaquer trop tôt avec une armée 1936 minuscule.",
        "Débarquer sans maîtrise du ciel ET de la mer.",
        "Négliger les chantiers navals : sans flotte, aucune projection.",
        "Oublier de lever les lois de neutralité."
      ]
    },

    "royaume-uni": {
      name: "Royaume-Uni", file: "royaume-uni.html", flag: "royaume-uni",
      ideology: "democracy", ideologyLabel: "Démocratique", leader: "George VI / N. Chamberlain", difficulty: 3, accent: "#6f8fd0",
      tagline: "R56 : l'empire des mers avec un arbre enrichi — focus navals/aériens étoffés et chemins alt-history (parti du Roi, etc.).",
      overview:
        "En R56, le Royaume-Uni garde son identité — défense navale et aérienne avant l'offensive — avec un arbre de focus élargi (branches navales/aériennes plus détaillées, options alt-history comme un parti du Roi ou un virage autoritaire). Ton plan reste : gagner la bataille d'Angleterre (chasseurs + radar + DCA), tenir la Méditerranée contre l'Italie, étrangler l'Axe par blocus, puis débarquer en Europe avec les USA. L'IA R56 étant plus solide, soigne ta défense aérienne et tes escortes anti-sous-marines.",
      strengths: [
        "Royal Navy : la plus grande flotte de départ, maîtrise des mers et convois.",
        "Empire mondial : manpower et ressources via dominions/colonies.",
        "Bonne aviation (Spitfire/radar) + focus aériens R56 étoffés.",
        "Position insulaire : très difficile à envahir si tu tiens la Manche."
      ],
      weaknesses: [
        "Armée de terre et manpower métropolitain limités.",
        "Malus politiques (guerre impopulaire) à lever par focus.",
        "Empire dispersé : plusieurs théâtres simultanés.",
        "Dépendance aux convois : la guerre sous-marine peut t'étrangler."
      ],
      start: [
        "Pas de menace immédiate, mais l'Axe monte : prépare air et mer.",
        "Malus politiques à résorber (focus) pour mobiliser correctement.",
        "Dominions (Canada, Australie, Inde...) = manpower si tu gères l'empire.",
        "Arbre R56 : branches navales/aériennes détaillées + voies alt-history."
      ],
      focus: [
        { name: "Branche politique : lever les malus / réarmement", why: "Résorbe les esprits négatifs et autorise une vraie mobilisation." },
        { name: "Industrie + slots de recherche", why: "Renforce ta base et ton avance technologique." },
        { name: "Branche aérienne (RAF / radar / Spitfire) étendue", why: "Cœur de la bataille d'Angleterre ; R56 ajoute des focus aériens." },
        { name: "Branche navale (Royal Navy) étendue", why: "Entretiens ta domination des mers et tes capacités de débarquement." },
        { name: "Conscription / mobilisation de l'empire", why: "Élargit ton manpower au-delà de l'île." },
        { name: "Défense de la Méditerranée / Afrique", why: "Sécurise Suez, Gibraltar, Malte face à l'Italie." },
        { name: "Coopération avec les USA (ou voie alt-history R56)", why: "Prépare les débarquements conjoints ; R56 ouvre des chemins alternatifs." }
      ],
      research: [
        { cat: "Air (priorité)", items: ["Chasseurs (Spitfire)", "Radar (énorme bonus défensif)", "CAS / bombardiers tactiques", "Moteurs / jets (1956)"] },
        { cat: "Marine", items: ["Porte-avions + aviation embarquée", "Destroyers / sonar (anti-sous-marins)", "Croiseurs", "Radar naval"] },
        { cat: "Industrie", items: ["Industrie concentrée (puis dispersée si bombardé)", "Construction", "Raffinage", "Outillage"] },
        { cat: "Armée", items: ["Infanterie", "Chars moyens (débarquements)", "Artillerie + antichar"] }
      ],
      construction: [
        { phase: "1936 → 1939 : BASE + AIR/MER", items: ["Usines civiles d'abord.", "Radar sur la côte sud (bataille d'Angleterre).", "Chantiers navals pour entretenir/renforcer la flotte."] },
        { phase: "1939 → 1941 : DÉFENSE DE L'ÎLE", items: ["DCA sur Londres et l'industrie (contre le Blitz).", "Aérodromes dans le sud.", "Usines militaires (avions en priorité)."] },
        { phase: "1941+ : PROJECTION", items: ["Bases en Méditerranée / Afrique du Nord.", "Ports et aérodromes pour les débarquements.", "Production de destroyers contre les U-boots."] }
      ],
      templates: [
        { name: "Infanterie de défense côtière", role: "Garder côtes / empire", width: "10-20", line: ["5-9× Infanterie", "(1× Artillerie)"], support: ["Génie", "Artillerie", "DCA"], note: "Tient les ports le temps que la flotte intervienne. Spam bon marché." },
        { name: "Infanterie de ligne", role: "Afrique / Europe", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Standard pour l'Afrique du Nord puis le continent." },
        { name: "Char moyen / Marines", role: "Débarquement & percée", width: "20-35", line: ["Marines 7+2 OU 10× Char moyen + 6× Mécanisé"], support: ["Génie (d'assaut)", "Logistique", "Recon", "DCA"], note: "Marines pour la tête de pont, chars pour exploiter avec les USA." }
      ],
      doctrines: {
        land: "Grand plan de bataille (planification + débarquements). R56 ajoute une doctrine terrestre supplémentaire ; Force de feu supérieure en alternative.",
        air: "Intégrité opérationnelle (bataille d'Angleterre) ; Destruction stratégique pour bombarder l'Allemagne.",
        navy: "Suprématie navale ou Frappe de base selon ton ratio cuirassés/porte-avions."
      },
      war: [
        { phase: "1939-40", title: "Tenir après la chute de la France", text: "Rapatrie ton corps expéditionnaire, renforce aviation et radar. Ne gaspille pas ta flotte." },
        { phase: "1940", title: "Bataille d'Angleterre", text: "Chasseurs au-dessus du sud, radar + DCA. Gagne le ciel et Sea Lion devient impossible." },
        { phase: "1940-42", title: "Méditerranée & Afrique du Nord", text: "Bats la marine italienne, sécurise Malte/Suez/Gibraltar, repousse l'Axe en Afrique. Ton théâtre offensif principal." },
        { phase: "1943-56", title: "Retour sur le continent", text: "Avec les USA, masse les divisions, gagne le ciel, débarque (Italie puis France). Pousse vers l'Allemagne." }
      ],
      tips: [
        "Radar côtier + chasseurs durables = bataille d'Angleterre quasi gagnée.",
        "Beaucoup de destroyers : la guerre sous-marine R56 peut couper tes convois.",
        "Ne disperse pas ta flotte : combats regroupé avec couverture aérienne.",
        "Utilise tes dominions pour le manpower et des fronts secondaires."
      ],
      pitfalls: [
        "Engager la Royal Navy sans couverture aérienne → pertes lourdes.",
        "Laisser tomber l'Afrique du Nord : perdre Suez effondre la Méditerranée.",
        "Négliger l'anti-sous-marin : convois et ravitaillement d'empire s'effondrent.",
        "Débarquer en Europe trop tôt, sans les USA ni le ciel."
      ]
    },

    "japon": {
      name: "Japon (Empire du Japon)", file: "japon.html", flag: "japon",
      ideology: "neutral", ideologyLabel: "Non-aligné (militariste)", leader: "Hirohito / Hideki Tōjō", difficulty: 3, accent: "#d9645c",
      tagline: "R56 : le tigre du Pacifique avec un choix net Frappe au Nord (URSS) vs Frappe au Sud (Pacifique), et un arbre étoffé.",
      overview:
        "En R56, le Japon garde sa dépendance à la mer et au pétrole, avec un arbre de focus enrichi qui clarifie le grand dilemme stratégique : la « Frappe au Nord » (attaquer l'URSS avec l'Allemagne) ou la « Frappe au Sud » (Pacifique, Indes néerlandaises). Ton plan classique : neutraliser la Chine vite (mécanisme d'escalade du Pont Marco-Polo), bâtir une flotte de porte-avions, puis saisir les ressources du Sud (pétrole, caoutchouc). La Chine R56 (manpower énorme, arbre étoffé) peut être plus coriace.",
      strengths: [
        "Marine puissante (porte-avions + aéronavale redoutable).",
        "Bonne position pour des débarquements en chaîne dans le Pacifique.",
        "Arbre R56 étoffé : choix clair Nord/Sud, Sphère de coprospérité, industrie de guerre.",
        "Infanterie correcte contre une Chine désorganisée."
      ],
      weaknesses: [
        "Pénurie chronique de pétrole/caoutchouc → conquête obligatoire (Indes néerlandaises).",
        "Malus de départ du Pont Marco-Polo (gros -% à l'attaque vs Chine).",
        "Industrie moyenne, dispersée sur des îles : logistique navale fragile.",
        "Chine R56 renforcée : la guerre peut durer plus longtemps."
      ],
      start: [
        "Guerre avec la Chine imminente (incident du Pont Marco-Polo, 1937).",
        "Ressources critiques importées : vulnérable à un embargo.",
        "Traité naval de Londres limitant : songe à le quitter via focus.",
        "Mandchoukouo + Corée sous contrôle : base industrielle continentale."
      ],
      focus: [
        { name: "Purger la faction Kōdōha", why: "Stabilise ta politique militaire et débloque l'arbre." },
        { name: "Guider les Zaibatsus", why: "Boost industriel via les conglomérats." },
        { name: "Loi de mobilisation nationale + slots de recherche", why: "Capacité de production et avance technologique." },
        { name: "Quitter le traité naval de Londres", why: "Débride la construction de gros navires." },
        { name: "Choix R56 : Frappe au Nord (URSS) OU Frappe au Sud (Pacifique)", why: "R56 met en avant ce dilemme : le Nord aide l'Axe contre l'URSS, le Sud sécurise le pétrole." },
        { name: "Incident du Pont Marco-Polo", why: "Déclenche la guerre avec la Chine quand tu es prêt." },
        { name: "Nationaliser l'industrie de guerre / État de défense", why: "Bascule l'économie vers l'effort de guerre." }
      ],
      research: [
        { cat: "Marine (priorité)", items: ["Porte-avions + aviation embarquée", "Cuirassés / croiseurs", "Destroyers + sonar", "Radar naval"] },
        { cat: "Air", items: ["Aéronavale (coule les flottes)", "Chasseurs (embarqués + terrestres)", "CAS", "Moteurs"] },
        { cat: "Industrie", items: ["Industrie concentrée", "Construction", "Raffinage (carburant !)", "Caoutchouc synthétique"] },
        { cat: "Armée", items: ["Infanterie + marines", "Artillerie", "Chars légers/moyens (Chine)"] }
      ],
      construction: [
        { phase: "1936 → 1937 : PRÉ-CHINE", items: ["Usines civiles + chantiers navals.", "Raffineries (atténuer la pénurie de carburant).", "Infrastructure en Mandchourie."] },
        { phase: "1937 → 1941 : MONTÉE EN PUISSANCE", items: ["Bascule usines militaires (avions navals + équipement).", "Chantiers navals à fond (porte-avions).", "Ports/aérodromes sur les îles avancées."] },
        { phase: "Guerre du Pacifique", items: ["Bases avancées sur les îles conquises.", "Raffineries sur les champs pétroliers capturés (Indes néerlandaises).", "DCA et défense côtière sur les îles clés."] }
      ],
      templates: [
        { name: "Infanterie (Chine)", role: "Conquête continentale", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "Recon", "DCA"], note: "Suffisant contre la Chine ; spam économique (la Chine R56 peut demander un peu plus)." },
        { name: "Marines", role: "Débarquements d'îles", width: "18-20", line: ["7× Marines", "2× Artillerie"], support: ["Génie", "Artillerie", "DCA", "Recon"], note: "Cœur de la ruée du Sud : îles du Pacifique et Asie du Sud-Est. Forces spéciales." },
        { name: "Char léger/moyen", role: "Percée en Chine", width: "20-35", line: ["Chars légers/moyens + Motorisé"], support: ["Recon", "Génie", "Logistique"], note: "Accélère l'encerclement des armées chinoises sur la côte." }
      ],
      doctrines: {
        land: "Assaut de masse ou Grand plan de bataille pour la Chine. R56 ajoute une doctrine terrestre supplémentaire.",
        air: "Base Strike navale + aéronavale forte : coule les flottes US/UK.",
        navy: "Frappe de base (Base Strike) : l'âme de la marine japonaise (aviation embarquée + aéronavale terrestre)."
      },
      war: [
        { phase: "1937", title: "Guerre avec la Chine", text: "Laisse la Chine t'attaquer (le malus Marco-Polo pénalise TON attaque). Tiens la ligne, puis escalade via le menu Décisions à chaque disponibilité. Encercle sur la côte. La Chine R56 peut tenir un peu plus longtemps." },
        { phase: "1940", title: "Sécuriser le continent", text: "Indochine (après la chute de la France), Mandchourie : prépare logistique et industrie pour la grande guerre." },
        { phase: "Déc. 1941", title: "Pearl Harbor & ruée du Sud", text: "Frappe Pearl Harbor (chance réduite en 1.19, améliorable par focus). Simultanément, Philippines, Malaisie (caoutchouc) et Indes néerlandaises (PÉTROLE)." },
        { phase: "1942-56", title: "Défendre le périmètre", text: "Ressources saisies : tiens le périmètre insulaire contre la contre-offensive US. Concentre tes porte-avions, fortifie les îles clés. Le temps joue contre toi." }
      ],
      tips: [
        "Contre la Chine : NE FONCE PAS au début. Défends, escalade, puis encercle.",
        "Le pétrole est ta survie : les Indes néerlandaises sont l'objectif n°1 du Sud.",
        "Concentre tes porte-avions en une flotte avec couverture de chasse.",
        "Choisis tôt Nord ou Sud (R56) et engage-toi : ne fais pas les deux à moitié."
      ],
      pitfalls: [
        "Attaquer la Chine de front sous le malus Marco-Polo.",
        "Déclarer la guerre aux USA sans avoir sécurisé le pétrole.",
        "Disperser ta flotte île par île : détruite en détail.",
        "Négliger l'anti-sous-marin : tes convois de ressources s'effondrent."
      ]
    },

    "italie": {
      name: "Italie (Royaume d'Italie)", file: "italie.html", flag: "italie",
      ideology: "fascism", ideologyLabel: "Fasciste", leader: "Benito Mussolini", difficulty: 3, accent: "#5fa86f",
      tagline: "R56 : le défi méditerranéen adouci — l'arbre étendu donne plus d'industrie pour corriger le départ faible du vanilla.",
      overview:
        "En R56, l'Italie reste exigeante mais son arbre de focus enrichi offre davantage de focus industriels (qui corrigent en partie sa faiblesse vanilla) et des chemins alt-history (options monarchistes, ambitions de nouvel Empire romain). Ta position méditerranéenne est en or. Plan : consolider l'Afrique de l'Est, intervenir en Espagne, puis viser le grand objectif — fermer la Méditerranée (Suez/Gibraltar) avec l'Afrika Korps allemand, tout en disputant la mer à la Royal Navy.",
      strengths: [
        "Position stratégique centrale en Méditerranée (Suez, Gibraltar, Malte).",
        "Marine correcte (Regia Marina) pour contester la Méditerranée.",
        "Arbre R56 étendu : plus de focus industriels + voies alt-history.",
        "Allié majeur de l'Axe : profite de l'aide allemande et des fronts partagés."
      ],
      weaknesses: [
        "Industrie/technologie de départ faibles (mais R56 aide à rattraper).",
        "Armée de qualité médiocre : doctrine et équipement à rattraper.",
        "Ressources limitées (pétrole).",
        "Risque d'enlisement (Grèce, Afrique) sans coordination allemande."
      ],
      start: [
        "Souvent déjà en train de finir la conquête de l'Éthiopie en 1936.",
        "Position méditerranéenne : frappe l'Afrique du Nord/Moyen-Orient britanniques.",
        "Industrie modeste : priorise l'économie tôt (focus R56 généreux).",
        "Intervention possible dans la guerre civile espagnole (nationalistes)."
      ],
      focus: [
        { name: "Branche industrielle étendue (nord/sud + slot de recherche)", why: "Priorité n°1 : R56 donne plus de focus industriels pour combler ta faiblesse." },
        { name: "Pacifier l'Éthiopie / Afrique de l'Est", why: "Consolide tes gains coloniaux et libère des troupes." },
        { name: "Refonte de l'armée (Regio Esercito)", why: "Améliore l'esprit national militaire et tes bonus terrestres." },
        { name: "Refonte navale (Regia Marina)", why: "Renforce ta flotte pour disputer la Méditerranée." },
        { name: "Intervention en Espagne", why: "XP de combat + bonus + allié potentiel au sud-ouest." },
        { name: "Refonte aérienne (Regia Aeronautica)", why: "Couvre tes flottes et tes offensives africaines." },
        { name: "Voie d'expansion / alt-history (Empire romain, monarchie)", why: "R56 ajoute des chemins ; évite quand même de t'éparpiller." }
      ],
      research: [
        { cat: "Industrie (priorité)", items: ["Industrie concentrée", "Construction", "Outillage", "Raffinage (carburant rare)"] },
        { cat: "Marine", items: ["Croiseurs / cuirassés (Méditerranée)", "Destroyers + sonar", "Sous-marins", "Radar naval"] },
        { cat: "Armée", items: ["Infanterie", "Montagnards / marines (terrain africain & grec)", "Artillerie + antichar", "Chars légers/moyens"] },
        { cat: "Air", items: ["Chasseurs", "CAS", "Aéronavale", "Moteurs"] }
      ],
      construction: [
        { phase: "1936 → 1938 : ÉCONOMIE", items: ["Usines civiles d'abord (rattrape ton industrie).", "Raffineries (carburant).", "Infrastructure coloniale (Libye) pour soutenir l'Afrique."] },
        { phase: "1938 → 1940 : ARMER", items: ["Usines militaires + chantiers navals.", "Ports et aérodromes en Libye / Dodécanèse.", "DCA sur le nord industriel."] },
        { phase: "Guerre méditerranéenne", items: ["Bases avancées vers l'Égypte.", "Renforce la logistique africaine (désert difficile).", "Défense côtière des ports clés."] }
      ],
      templates: [
        { name: "Infanterie de ligne", role: "Front principal", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie de soutien", "DCA", "Recon"], note: "Standard, gardé bon marché vu ton industrie." },
        { name: "Montagnards / Marines", role: "Désert, montagne, débarquement", width: "18-25", line: ["7-9× Montagnards", "(2× Artillerie)"], support: ["Génie", "Artillerie", "Recon"], note: "Excellents en terrain africain/grec et pour les débarquements méditerranéens." },
        { name: "Char léger/moyen", role: "Percée en Afrique", width: "20-35", line: ["Chars + Motorisé/Mécanisé"], support: ["Recon", "Logistique", "Génie"], note: "La logistique du désert limite les grosses divisions : reste mobile." }
      ],
      doctrines: {
        land: "Force de feu supérieure (divisions petites mais meurtrières) ou Guerre mobile pour l'Afrique. R56 ajoute une doctrine terrestre supplémentaire.",
        air: "Intégrité opérationnelle pour couvrir tes flottes et l'Afrique du Nord.",
        navy: "Suprématie navale ou Frappe de base : dispute la Méditerranée, coule les convois britanniques."
      },
      war: [
        { phase: "1936", title: "Finir l'Éthiopie", text: "Termine et pacifie l'Afrique de l'Est, puis réorganise tes forces avant tout le reste." },
        { phase: "1936-39", title: "Espagne & préparation", text: "Corps en Espagne (nationalistes) pour XP/bonus. En parallèle, monte industrie et marine (focus R56). Choisis ton grand objectif." },
        { phase: "1940", title: "Afrique du Nord", text: "Quand l'Allemagne attaque la France, frappe l'Égypte depuis la Libye, vise Suez. Coordonne avec l'Afrika Korps : à deux, fermez la Méditerranée." },
        { phase: "1940-56", title: "Maîtrise de la Méditerranée", text: "Bats/neutralise la Royal Navy (couverture aérienne Sicile/Libye), prends Malte et Gibraltar si possible. Évite l'enlisement en Grèce sans appui allemand." }
      ],
      tips: [
        "Priorise l'industrie tôt : les focus R56 t'aident à rattraper les autres majeures.",
        "Ne t'attaque pas seul à la Grèce/Afrique sans plan : coordonne avec l'Allemagne.",
        "Couverture aérienne (Sicile/Libye) = ce qui rend ta marine viable face à la Royal Navy.",
        "Montagnards/marines + bonus de terrain = tu frappes au-dessus de ton niveau dans le désert et les montagnes."
      ],
      pitfalls: [
        "Te disperser sur tous les fronts (Grèce + Afrique + Espagne).",
        "Engager la Regia Marina sans couverture aérienne.",
        "Négliger l'industrie malgré les focus R56 généreux.",
        "Surextensionner en Afrique sans logistique : attrition mortelle."
      ]
    },

    "france": {
      name: "France (République française)", file: "france.html", flag: "france",
      ideology: "democracy", ideologyLabel: "Démocratique", leader: "Albert Lebrun", difficulty: 4, accent: "#6f8fd0",
      tagline: "R56 : tenir 1940, mais avec plus d'outils — l'arbre étendu offre stabilité, industrie et chemins alt-history pour survivre.",
      overview:
        "En R56, la France reste le défi défensif du jeu, mais son arbre de focus enrichi offre davantage d'outils pour résorber l'instabilité (Gouvernement désuni), booster l'industrie et explorer des chemins alt-history. La clé ne change pas : fortifier les Ardennes et la frontière belge (là où l'IA allemande perce), garder une réserve mobile, et tenir jusqu'à l'épuisement allemand à l'est. L'IA allemande R56 étant plus solide, ta préparation défensive doit être encore plus sérieuse.",
      strengths: [
        "Industrie et armée de départ honorables, renforcées par les focus R56.",
        "Ligne Maginot existante : flanc est déjà solide.",
        "Empire colonial + alliés (Royaume-Uni, Petite Entente possible).",
        "Si tu survis à 1940, l'Axe est condamné à terme (et la timeline 1956 joue pour toi)."
      ],
      weaknesses: [
        "Gouvernement désuni : faible PP, stabilité basse, malus (R56 donne plus d'outils pour le gérer).",
        "Doctrine de départ défensive et lente ; commandement médiocre.",
        "L'IA allemande perce par les Ardennes / la Belgique — pas par la Maginot.",
        "IA allemande R56 plus performante : la défense doit être impeccable."
      ],
      start: [
        "Menace directe : l'invasion allemande arrive vers mai 1940.",
        "Esprit national 'Gouvernement désuni' à résorber via focus (plus d'options en R56).",
        "Maginot solide à l'est, MAIS Ardennes/frontière belge = ton vrai point faible.",
        "Allié au Royaume-Uni : coordonne ta défense."
      ],
      focus: [
        { name: "Résorber l'instabilité (Gouvernement désuni)", why: "Récupère PP et stabilité ; R56 ajoute des outils pour accélérer ça." },
        { name: "Branche industrielle + slots de recherche", why: "Renforce ta production et rattrape ton retard." },
        { name: "Extension des fortifications (au-delà de la Maginot)", why: "Prépare la fortification des Ardennes / frontière belge — ton vrai bouclier." },
        { name: "Refonte de l'armée / doctrine", why: "Modernise une armée partie sur une doctrine défensive lente." },
        { name: "Conscription / mobilisation", why: "Élargit ton manpower pour tenir un long front." },
        { name: "Coopération Royaume-Uni / Petite Entente (ou alt-history R56)", why: "Sécurise tes alliances et un second front ; R56 ouvre des chemins alternatifs." },
        { name: "Branche aérienne / blindés", why: "Chasseurs pour contester le ciel + réserve blindée mobile." }
      ],
      research: [
        { cat: "Industrie + fortifications (priorité)", items: ["Construction (pour bâtir vite tes forts !)", "Industrie concentrée", "Outillage", "Génie / fortifications"] },
        { cat: "Armée", items: ["Infanterie + armes d'infanterie", "Chars moyens (réserve mobile)", "Antichar (vital vs Panzers)", "Artillerie"] },
        { cat: "Air", items: ["Chasseurs (contester la Luftwaffe)", "CAS", "Moteurs"] },
        { cat: "Soutien", items: ["Radar", "Logistique", "Chiffrement"] }
      ],
      construction: [
        { phase: "1936 → 1938 : ÉCONOMIE + FORTS", items: ["Usines civiles d'abord.", "COMMENCE TÔT les forts sur les Ardennes et la frontière belge (longs à construire !).", "Infrastructure si besoin."] },
        { phase: "1938 → 1940 : DÉFENSE", items: ["Termine la ligne fortifiée Ardennes-Belgique (niveau élevé).", "Usines militaires : stocke équipement + antichar.", "DCA sur Paris et le nord industriel."] },
        { phase: "1940 : RÉSISTER", items: ["Aérodromes dans le nord pour ta chasse.", "Renforce les secteurs sous pression.", "Garde des réserves construites derrière le front."] }
      ],
      templates: [
        { name: "Infanterie de fort", role: "Tenir la ligne fortifiée", width: "20", line: ["9× Infanterie", "1× Artillerie"], support: ["Génie (bonus de fort !)", "Artillerie de soutien", "Antichar", "DCA"], note: "Le génie augmente l'effet des forts. Antichar indispensable vs Panzers. Spam sur Ardennes/Belgique." },
        { name: "Char moyen (réserve mobile)", role: "Colmater & contre-attaquer", width: "30-35", line: ["8-10× Char moyen", "4-6× Mécanisé/Motorisé"], support: ["Génie", "DCA", "Logistique", "Recon"], note: "Garde 6-12 de ces divisions en réserve pour boucher toute percée et contre-encercler." },
        { name: "Infanterie de ligne", role: "Reste du front", width: "18-20", line: ["7× Infanterie", "2× Artillerie"], support: ["Génie", "Artillerie", "DCA", "Recon"], note: "Pour les secteurs moins fortifiés et l'appui général." }
      ],
      doctrines: {
        land: "Grand plan de bataille (bonus défensifs + planification) ou Force de feu supérieure. R56 ajoute une doctrine terrestre supplémentaire. La défense est ta priorité en 1940.",
        air: "Intégrité opérationnelle : conteste le ciel pour limiter le CAS allemand.",
        navy: "Secondaire : protège la Méditerranée avec les Britanniques."
      },
      war: [
        { phase: "1936-39", title: "Préparer le mur", text: "Résorbe l'instabilité (outils R56), monte l'industrie, et SURTOUT fortifie les Ardennes et la frontière belge. Constitue une réserve blindée." },
        { phase: "Mai 1940", title: "Le choc — tenir les Ardennes", text: "L'Allemagne tente le Sichelschnitt par les Ardennes/Sedan. Avec des forts et de l'antichar là, la percée échoue. Bouche tout enfoncement avec ta réserve blindée." },
        { phase: "1940-41", title: "Stabiliser le front", text: "Assaut initial brisé, le front se fige. Tiens, use l'Allemagne, coordonne avec le corps expéditionnaire britannique." },
        { phase: "1942-56", title: "Contre-offensive alliée", text: "Quand l'URSS et les USA pèsent, passe à l'offensive avec tes blindés et tes alliés. Pousse vers le Rhin." }
      ],
      tips: [
        "LA leçon France : fortifie les ARDENNES et la frontière belge, pas seulement la Maginot.",
        "Mets de l'antichar dans tes divisions de défense : les Panzers percent l'infanterie sans piercing.",
        "Commence les forts dès 1936 : lents à construire, sinon trop tard.",
        "Garde 6-12 divisions blindées en réserve mobile pour colmater immédiatement."
      ],
      pitfalls: [
        "Tout miser sur la Maginot et laisser les Ardennes/Belgique faibles.",
        "Étaler ton armée sans réserve mobile : un trou = encerclement.",
        "Ignorer la stabilité/PP malgré les outils R56.",
        "Commencer les forts en 1939 = trop tard."
      ]
    }
  },

  /* ===================== VOIES IDÉOLOGIQUES — ROAD TO 56 =====================
     La voie historique de chaque pays réutilise le contenu de countriesR56
     (overview/focus/war/tips/pitfalls). Ici on définit le NOM de la voie
     historique + ses points clés, et les VOIES ALTERNATIVES (alt-history). */
  r56Paths: {

    "allemagne": {
      histName: "Reich nazi (historique)",
      histFeatures: [
        "Cercle intérieur (Speer / Göring / Himmler) : 3 Reichsleiters peuvent à terme supplanter Hitler.",
        "Anschluss + Sudètes + Tchéquie sans guerre, puis la Pologne déclenche le conflit.",
        "V-armes, jets He-162 et technologies secrètes de fin de partie.",
        "Reichskommissariats sur les territoires conquis (voie von Neurath)."
      ],
      alt: [
        { id: "de-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Monarchiste / Kaiserreich", name: "Restauration de l'Empire allemand",
          summary: "Renverser les nazis pour restaurer la monarchie des Hohenzollern.",
          overview: "Renverser le régime nazi par une guerre civile pour restaurer la monarchie des Hohenzollern (Empire allemand). Selon tes choix : monarchie absolue sous Guillaume II, monarchie constitutionnelle (Guillaume II/III) ou lignée Guillaume IV avec Ludwig Beck. Tu obtiens des buts de guerre contre la France et le Royaume-Uni, peux restaurer les monarchies italienne et austro-hongroise, et t'allies à l'est pour écraser l'URSS.",
          focus: [
            { name: "Déstabiliser le régime nazi", why: "Monte le soutien monarchiste et prépare le coup / la guerre civile contre les nazis." },
            { name: "Guerre civile allemande", why: "Renverse Hitler ; tu sors affaibli mais légitime." },
            { name: "Restaurer les Hohenzollern", why: "Couronne Guillaume II (absolue) ou opte pour une monarchie constitutionnelle." },
            { name: "Reconstruction (industrie + manpower)", why: "Branche partagée monarchiste/démocrate : compense les pertes de la guerre civile." },
            { name: "Restaurer les monarchies alliées (Autriche-Hongrie, Italie)", why: "Reforme un bloc monarchiste en Europe centrale." },
            { name: "Croisade contre le bolchevisme", why: "Buts de guerre à l'est ; allie les nations de l'Est contre l'URSS." }
          ],
          features: [
            "Passe par une guerre civile : tu démarres ta vraie partie affaibli, prévois une reconstruction.",
            "Buts de guerre contre la France ET le Royaume-Uni (revanche de 1918).",
            "Peut restaurer l'Autriche-Hongrie et la monarchie italienne comme alliés.",
            "Orientation anti-URSS : la croisade à l'est reste l'objectif central."
          ],
          war: [
            { phase: "1936-37", title: "Guerre civile", text: "Gagne la guerre civile contre les nazis (concentre tes divisions loyalistes, sécurise les régions industrielles), puis reconstruis." },
            { phase: "1938-40", title: "Reconquête de l'Ouest", text: "Buts de guerre contre la France/UK : refais 1914-18, mais avec les outils du blitzkrieg (Sichelschnitt par les Ardennes)." },
            { phase: "1941+", title: "Croisade à l'est", text: "Avec tes alliés monarchistes, écrase l'URSS — même logique que Barbarossa (encerclements, supply, hiver)." }
          ],
          tips: ["Sécurise les états industriels DÈS la guerre civile pour ne pas saborder ton économie.", "Reconstruis vite via la branche partagée avant de te lancer à l'ouest.", "Les alliés monarchistes (Autriche-Hongrie, Italie) allègent ton front."],
          pitfalls: ["Sous-estimer le coût de la guerre civile (temps + industrie).", "Te lancer à l'ouest avant d'avoir reconstruit ton armée.", "Oublier que l'URSS reste l'objectif final."] },

        { id: "de-demo", ideology: "democracy", ideologyLabel: "Démocratique", sub: "Anti-nazi", name: "République allemande restaurée",
          summary: "Renverser les nazis pour une Allemagne démocratique alliée à la France.",
          overview: "Renverser les nazis (guerre civile) pour restaurer une Allemagne démocratique. Tu reconstruis le pays, peux t'allier à la France et obtiens des buts de guerre contre les nations fascistes restantes d'Europe (Italie surtout). Une voie défensive/diplomatique qui bascule contre l'Axe résiduel une fois remise sur pied.",
          focus: [
            { name: "Opposition au régime / putsch démocratique", why: "Monte le soutien démocrate et déclenche la chute des nazis." },
            { name: "Guerre civile", why: "Renverse Hitler ; sors affaibli mais légitime." },
            { name: "Reconstruction (industrie + manpower)", why: "Branche partagée : compense les pertes." },
            { name: "Réconciliation avec la France", why: "Alliance occidentale ; sécurise ta frontière ouest." },
            { name: "Coalition antifasciste", why: "Buts de guerre contre les fascistes européens restants (Italie)." }
          ],
          features: ["Passe par une guerre civile contre les nazis.", "Alliance possible avec la France et les démocraties occidentales.", "Buts de guerre contre les fascistes restants (Italie surtout).", "Profil plus défensif : tu n'es plus l'agresseur n°1 de l'Europe."],
          war: [
            { phase: "1936-37", title: "Guerre civile", text: "Bats les nazis, reconstruis." },
            { phase: "1938+", title: "Front antifasciste", text: "Avec la France/UK, isole et abats l'Italie fasciste ; surveille l'URSS." }
          ],
          tips: ["Allie-toi vite à la France : ensemble vous dominez l'Ouest.", "Reconstruis avant toute offensive.", "Tu peux laisser l'URSS et l'Axe résiduel s'épuiser mutuellement."],
          pitfalls: ["Guerre civile mal gérée = économie ruinée.", "Rester passif trop longtemps : fascistes/communistes consolident."] },

        { id: "de-com", ideology: "communism", ideologyLabel: "Communiste", sub: "KPD / Thälmann", name: "Allemagne soviétique",
          summary: "Porter le KPD au pouvoir et faire la révolution socialiste.",
          overview: "Porter le KPD (parti communiste) au pouvoir et, après la guerre civile, transformer l'Allemagne en république socialiste. Tu peux rejoindre le Komintern soviétique ou mener ta propre révolution en Europe. Les focus de démantèlement de la démocratie exigent que le KPD dirige le gouvernement.",
          focus: [
            { name: "Renforcer le KPD", why: "Monte le soutien communiste pour que le KPD prenne la tête du gouvernement." },
            { name: "Guerre civile / révolution", why: "Renverse l'ordre établi ; sors affaibli mais révolutionnaire." },
            { name: "Reconstruction socialiste (industrie)", why: "Réindustrialise sous planification." },
            { name: "Komintern OU révolution indépendante", why: "Allie l'URSS, ou mène ta propre faction communiste européenne." },
            { name: "Exporter la révolution", why: "Buts de guerre pour communiser les voisins." }
          ],
          features: ["Le KPD doit diriger le gouvernement pour débloquer la voie.", "Choix : rejoindre l'URSS (Komintern) ou faction indépendante.", "Passe par une guerre civile.", "Orientation offensive : communiser l'Europe."],
          war: [
            { phase: "1936-37", title: "Révolution", text: "Gagne la guerre civile, reconstruis sous planification." },
            { phase: "1938+", title: "Révolution européenne", text: "Avec ou sans l'URSS, abats l'Ouest capitaliste et l'Axe fasciste." }
          ],
          tips: ["Décide tôt URSS vs faction indépendante : ça change tes alliés.", "Reconstruis l'industrie avant d'exporter la révolution.", "Allemagne + URSS communistes = bloc quasi imbattable."],
          pitfalls: ["Guerre civile coûteuse.", "Isolement si tu refuses l'URSS sans alliés solides."] }
      ]
    },

    "urss": {
      histName: "URSS de Staline (historique)",
      histFeatures: [
        "Résorber les Grandes Purges pour débloquer l'armée.",
        "Plans quinquennaux : industrialisation massive.",
        "Défense en profondeur puis contre-offensive (Deep Battle).",
        "Manpower et espace quasi illimités."
      ],
      alt: [
        { id: "su-trotsky", ideology: "communism", ideologyLabel: "Communiste", sub: "Trotskisme", name: "Révolution permanente (Trotsky)",
          summary: "Évincer Staline pour Trotsky : guerre civile facile, économie ruinée.",
          overview: "Évincer Staline au profit de Trotsky et de la révolution permanente. C'est la guerre civile la PLUS facile des options soviétiques, mais tu hérites de la pire économie et de gros malus permanents de pouvoir politique. Voie offensive tournée vers l'exportation de la révolution mondiale.",
          focus: [
            { name: "Soutenir Trotsky", why: "Monte le courant trotskiste contre Staline." },
            { name: "Guerre civile (la plus facile)", why: "Trotsky l'emporte aisément, mais l'économie en sort exsangue." },
            { name: "Révolution permanente", why: "Bonus offensifs/idéologiques, au prix de malus PP permanents." },
            { name: "Komintern agressif", why: "Exporte la révolution chez tes voisins." }
          ],
          features: ["Guerre civile la plus facile des voies soviétiques.", "Pire économie + malus PP permanents : gère la pénurie.", "Très offensif : la révolution mondiale comme but.", "Pour qui veut frapper tôt et fort idéologiquement."],
          war: [
            { phase: "1936", title: "Guerre civile express", text: "Écrase les staliniens rapidement." },
            { phase: "1937+", title: "Révolution mondiale", text: "Frappe les voisins isolés, exporte la révolution — mais ton économie limite ton armée." }
          ],
          tips: ["Industrialise dur juste après la guerre civile pour compenser.", "Frappe les voisins faibles avant que l'Axe ne monte.", "Gère soigneusement ton PP réduit."],
          pitfalls: ["Économie exsangue : ne surextensionne pas.", "Malus PP permanents : focus/lois plus lents."] },

        { id: "su-boukharine", ideology: "communism", ideologyLabel: "Communiste", sub: "Opposition de droite", name: "NEP prolongée (Boukharine)",
          summary: "Coup contre Staline : tu gardes Toukhatchevski. Voie réputée forte.",
          overview: "Renverser Staline au profit de Boukharine et de la ligne modérée (NEP prolongée). Tu gardes Toukhatchevski (excellent maréchal), réduis tes biens de consommation (plus d'usines exploitables) mais subis un malus de vitesse de construction. Considérée comme l'une des voies les plus FORTES si tu réussis le coup et comptes affronter les Alliés ensuite.",
          focus: [
            { name: "Soutenir Boukharine", why: "Monte l'opposition de droite contre Staline." },
            { name: "Coup d'État", why: "Évince Staline ; tu conserves Toukhatchevski et le corps des officiers." },
            { name: "NEP prolongée (économie mixte)", why: "Réduction des biens de consommation : plus d'usines disponibles." },
            { name: "Modernisation militaire (Toukhatchevski)", why: "Doctrine et officiers de haut niveau." }
          ],
          features: ["Tu gardes Toukhatchevski (maréchal d'élite) et un meilleur corps d'officiers.", "Réduction des biens de conso (plus d'usines) mais malus de construction.", "Souvent jugée la voie soviétique la plus puissante.", "Coup d'État plutôt que longue guerre civile si bien préparé."],
          war: [
            { phase: "1936", title: "Le coup", text: "Réussis le coup contre Staline (prépare ton soutien), évite une guerre civile longue." },
            { phase: "1941+", title: "Barbarossa et au-delà", text: "Avec une meilleure armée que Staline, survis à Barbarossa puis écrase l'Axe — voire les Alliés." }
          ],
          tips: ["Prépare bien le coup pour éviter une guerre civile destructrice.", "Exploite la réduction de biens de conso pour booster tes usines militaires.", "Toukhatchevski sur ton front principal."],
          pitfalls: ["Malus de construction : planifie tes bâtiments en avance.", "Rater le coup → guerre civile que tu voulais éviter."] },

        { id: "su-tsar", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Monarchiste / Tsar", name: "Restauration impériale (Tsar)",
          summary: "Renverser les bolcheviks pour restaurer l'Empire russe.",
          overview: "Renverser les bolcheviks pour restaurer l'Empire russe. RT56 propose un arbre tsariste étendu, avec option de monarchie constitutionnelle. Tu transformes l'URSS en puissance nationaliste russe, débarrassée de l'idéologie communiste, avec ses propres ambitions territoriales.",
          focus: [
            { name: "Mouvement de restauration", why: "Monte le soutien monarchiste / des Blancs." },
            { name: "Guerre civile contre les bolcheviks", why: "Renverse le régime soviétique." },
            { name: "Couronner le Tsar (absolue ou constitutionnelle)", why: "Choisis ta forme de monarchie." },
            { name: "Reconstruction impériale", why: "Réindustrialise et reconstitue l'armée." },
            { name: "Ambitions territoriales russes", why: "Buts de guerre nationalistes (récupérer les pertes de 1918)." }
          ],
          features: ["Arbre tsariste étendu (RT56), monarchie absolue ou constitutionnelle.", "Passe par une guerre civile contre les bolcheviks.", "Russie nationaliste, libérée des contraintes idéologiques.", "Diplomatie plus libre : choisis tes ennemis (Axe, voisins, expansion)."],
          war: [
            { phase: "1936-37", title: "Guerre civile blanche", text: "Bats les bolcheviks, restaure l'Empire, reconstruis." },
            { phase: "1939+", title: "La nouvelle Russie", text: "Avec ton immense potentiel, choisis tes ennemis et ton expansion." }
          ],
          tips: ["Sécurise l'industrie pendant la guerre civile.", "Ton manpower reste colossal : reconstruis grand.", "Diplomatie libre : choisis tes alliances."],
          pitfalls: ["Guerre civile longue si le soutien monarchiste est faible.", "Isolement diplomatique initial à gérer."] },

        { id: "su-fascist", ideology: "fascism", ideologyLabel: "Fasciste", sub: "Voie fasciste", name: "Russie nationaliste fasciste",
          summary: "Régime ultranationaliste autoritaire après renversement des bolcheviks.",
          overview: "RT56 ajoute une voie fasciste pour la Russie : renverser les bolcheviks au profit d'un régime ultranationaliste autoritaire. Profil agressif et militariste, souvent tourné contre les voisins et susceptible de s'aligner ou de rivaliser avec l'Axe.",
          focus: [
            { name: "Monter le mouvement fasciste", why: "Soutien ultranationaliste." },
            { name: "Guerre civile", why: "Renverse les bolcheviks." },
            { name: "État militariste", why: "Bonus militaires et autoritaires." },
            { name: "Expansion nationaliste", why: "Buts de guerre agressifs." }
          ],
          features: ["Voie fasciste russe (RT56).", "Passe par une guerre civile.", "Profil militariste agressif.", "Alignement ou rivalité possible avec l'Axe."],
          war: [
            { phase: "1936-37", title: "Guerre civile", text: "Bats les bolcheviks." },
            { phase: "1938+", title: "Expansion", text: "Frappe les voisins, joue ta propre puissance ou rejoins/affronte l'Axe." }
          ],
          tips: ["Sécurise l'industrie pendant la guerre civile.", "Exploite ton manpower massif."],
          pitfalls: ["Guerre civile coûteuse.", "Position délicate entre Alliés et Axe."] }
      ]
    },

    "usa": {
      histName: "Démocratie de Roosevelt (historique)",
      histFeatures: [
        "Lever les lois de neutralité pour mobiliser l'économie.",
        "Industrie potentielle n°1 du jeu.",
        "Lend-Lease pour soutenir URSS / Royaume-Uni.",
        "Entrée en guerre via Pearl Harbor (Pacifique) puis Jour J (Europe)."
      ],
      alt: [
        { id: "us-com", ideology: "communism", ideologyLabel: "Communiste", sub: "Strengthen the Unions (arbre incomplet)", name: "Syndicats au pouvoir",
          summary: "Radicaliser le mouvement ouvrier — voie roleplay (arbre incomplet).",
          overview: "Via 'Strengthen the Unions', radicaliser le mouvement ouvrier et faire basculer les USA dans le communisme. Attention : l'arbre communiste américain est INCOMPLET dans RT56 — c'est une voie roleplay/expérimentale plus qu'optimisée.",
          focus: [
            { name: "Election Campaigning → Strengthen the Unions", why: "Oriente la campagne vers le mouvement ouvrier radical." },
            { name: "Radicaliser les syndicats", why: "Monte le soutien communiste." },
            { name: "Bascule communiste", why: "Les USA deviennent socialistes (arbre limité)." }
          ],
          features: ["Accès via 'Strengthen the Unions' (campagne électorale).", "Arbre communiste américain INCOMPLET : contenu limité.", "Voie roleplay : industrie énorme mais peu de focus dédiés.", "Peut rivaliser avec l'URSS pour le leadership communiste mondial."],
          war: [
            { phase: "Fin années 30", title: "Bascule interne", text: "Consolide le régime ; l'industrie reste ton atout." },
            { phase: "40s", title: "Projection", text: "Choisis tes cibles ; l'arbre limité te laisse improviser militairement." }
          ],
          tips: ["Ton industrie reste colossale : compense le manque de focus.", "Réserve cette voie au roleplay plutôt qu'à l'optimisation."],
          pitfalls: ["Arbre incomplet : peu de bonus dédiés.", "Moins de cohérence stratégique que la voie démocrate."] },

        { id: "us-fascist", ideology: "fascism", ideologyLabel: "Fasciste", sub: "Populist Sentiment", name: "Amérique populiste autoritaire",
          summary: "Exploiter le populisme pour une Amérique fasciste expansionniste.",
          overview: "Via 'Populist Sentiment', exploiter le mécontentement pour basculer les USA dans le fascisme. Régime autoritaire et expansionniste qui peut se tourner contre ses voisins (Canada, Amérique latine) et défier les puissances mondiales.",
          focus: [
            { name: "Election Campaigning → Populist Sentiment", why: "Oriente la campagne vers le populisme autoritaire." },
            { name: "Monter le mouvement fasciste", why: "Soutien et stabilité du nouveau régime." },
            { name: "Bascule fasciste", why: "Les USA deviennent fascistes." },
            { name: "Expansion continentale", why: "Buts de guerre (Canada, Amérique latine)." }
          ],
          features: ["Accès via 'Populist Sentiment' (campagne électorale).", "Régime autoritaire avec bonus militaires/industriels.", "Expansion possible en Amérique du Nord et latine.", "Peut s'opposer à la fois aux Alliés et au Komintern."],
          war: [
            { phase: "Fin années 30", title: "Bascule + réarmement", text: "Mobilise l'économie sans les contraintes démocratiques." },
            { phase: "40s", title: "Hégémonie américaine", text: "Domine le continent puis projette ta puissance outre-mer." }
          ],
          tips: ["Mobilisation économique plus libre qu'en démocrate.", "Sécurise le continent (Canada, Amérique latine) d'abord.", "Industrie + agressivité = puissance redoutable."],
          pitfalls: ["Tu peux te mettre le monde entier à dos.", "Gère la stabilité pendant la bascule."] }
      ]
    },

    "royaume-uni": {
      histName: "Démocratie / Empire (historique)",
      histFeatures: [
        "Royal Navy : la plus grande flotte du jeu.",
        "Gagner la bataille d'Angleterre (chasseurs + radar + DCA).",
        "Tenir la Méditerranée et l'Afrique du Nord.",
        "Débarquements en Europe avec les USA."
      ],
      alt: [
        { id: "uk-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Édouard VIII", name: "Édouard VIII, monarque absolu",
          summary: "Le Roi devient monarque absolu et s'aligne sur l'Allemagne.",
          overview: "Maintenir Édouard VIII sur le trône et en faire un monarque absolu. Le Roi dirige ses partisans (Lloyd George, Churchill, Mosley) pour former un parti à sa botte. Cette voie s'aligne sur l'Allemagne, vise l'Italie et l'URSS, et peut même obtenir un but de guerre contre les USA pour y réinstaller une monarchie.",
          focus: [
            { name: "Soutenir Édouard VIII", why: "Empêche l'abdication, renforce le Roi." },
            { name: "Le parti du Roi", why: "Lloyd George, Churchill, Mosley forment un parti favorable au monarque." },
            { name: "Monarchie absolue", why: "Concentre le pouvoir entre les mains du Roi." },
            { name: "Alignement avec l'Allemagne", why: "Rapprochement avec le Reich ; buts de guerre vs Italie/URSS." },
            { name: "Réinstaller une monarchie américaine", why: "But de guerre optionnel contre les USA." }
          ],
          features: ["Édouard VIII devient monarque absolu (non-aligné).", "S'aligne sur l'Allemagne plutôt que de la combattre.", "Buts de guerre contre l'Italie et l'URSS.", "But de guerre optionnel contre les USA (monarchie américaine)."],
          war: [
            { phase: "Fin années 30", title: "Consolidation royale", text: "Stabilise le régime du Roi et réarme avec la pleine Royal Navy." },
            { phase: "40s", title: "Guerre aux côtés du Reich", text: "Avec l'Allemagne, frappe l'URSS et l'Italie ; ta marine domine les mers." }
          ],
          tips: ["Tu gardes la pleine Royal Navy sans la combattre.", "Aligné avec l'Allemagne, plus d'URSS occidentale à craindre.", "Le but de guerre US est ambitieux : prépare une vraie flotte de débarquement."],
          pitfalls: ["Gère la stabilité pendant la prise de pouvoir du Roi.", "Une guerre contre les USA est colossale : ne la lance pas impréparé."] },

        { id: "uk-fascist", ideology: "fascism", ideologyLabel: "Fasciste", sub: "Mosley / Blackshirts", name: "Grande-Bretagne mosleyiste",
          summary: "Mosley au pouvoir via les Blackshirt Marches (bascule pacifique).",
          overview: "Porter Oswald Mosley et les Chemises noires au pouvoir via les 'Blackshirt Marches'. Des décisions te permettent de 'sécuriser' la Grande-Bretagne état par état ; en dépensant du PP pour des discours distanciant Mosley d'Hitler, tu rends le fascisme acceptable. Si tu maintiens >50% de stabilité ET >50% de soutien fasciste, tu marches sur Downing Street et bascules pacifiquement par référendum.",
          focus: [
            { name: "Organiser les Chemises noires", why: "Débloque les décisions de prise de contrôle état par état." },
            { name: "Marches des Chemises noires (décisions)", why: "Sécurise la Grande-Bretagne région par région." },
            { name: "Discours de Mosley", why: "Dépense du PP pour distancier Mosley d'Hitler et apaiser l'opinion." },
            { name: "Marche sur Downing Street", why: "Stabilité >50% + fascisme >50% → référendum et bascule pacifique." }
          ],
          features: ["Bascule par décisions (Blackshirt Marches), sans guerre civile si bien gérée.", "Maintiens stabilité >50% ET fascisme >50% pour le référendum.", "Les discours anti-Hitler de Mosley apaisent l'opinion (coût en PP).", "Garde l'Empire et la Royal Navy intacts."],
          war: [
            { phase: "Fin années 30", title: "Prise de pouvoir interne", text: "Sécurise les états, monte le fascisme, bascule par référendum." },
            { phase: "40s", title: "Empire fasciste", text: "Choisis tes alliances (Axe ou voie indépendante) avec la pleine Royal Navy." }
          ],
          tips: ["Surveille stabilité ET soutien fasciste (>50% chacun).", "Garde du PP pour les discours d'apaisement.", "Tu conserves l'Empire et la marine : énorme atout."],
          pitfalls: ["Stabilité sous 50% bloque la bascule pacifique.", "Négliger les discours → opinion hostile."] },

        { id: "uk-com", ideology: "communism", ideologyLabel: "Communiste", sub: "CPGB", name: "Grande-Bretagne socialiste",
          summary: "UK communiste : guerre finale contre l'Allemagne ET les USA.",
          overview: "Faire basculer le Royaume-Uni dans le communisme. Tu choisis ensuite d'allier l'URSS ou de former ta propre faction, puis de communiser d'autres nations européennes, avec pour but final la guerre contre l'Allemagne ET les USA et l'installation de régimes fantoches.",
          focus: [
            { name: "Monter le mouvement communiste", why: "Radicalise l'opinion, monte le CPGB." },
            { name: "Bascule communiste", why: "Le Royaume-Uni devient socialiste." },
            { name: "Komintern OU faction indépendante", why: "Allie l'URSS ou crée ta propre internationale." },
            { name: "Communiser l'Europe", why: "Buts de guerre pour répandre le communisme." }
          ],
          features: ["Choix : rejoindre l'URSS ou faction communiste indépendante.", "But final : guerre contre l'Allemagne ET les USA.", "Installe des régimes fantoches communistes.", "Garde l'Empire et la Royal Navy comme leviers."],
          war: [
            { phase: "Fin années 30", title: "Révolution + alliances", text: "Bascule, choisis tes alliés, réarme." },
            { phase: "40s", title: "Croisade rouge mondiale", text: "Avec/sans l'URSS, abats l'Axe puis défie les USA." }
          ],
          tips: ["Décide tôt URSS vs faction indépendante.", "Ta marine reste dominante : exploite-la.", "UK + URSS rouges = bloc écrasant."],
          pitfalls: ["Affronter Allemagne ET USA est très ambitieux : planifie.", "Isolement si tu refuses l'URSS sans alliés."] }
      ]
    },

    "japon": {
      histName: "Militaristes impériaux (historique)",
      histFeatures: [
        "Purge de la faction Kōdōha, contrôle des zaibatsus.",
        "Mécanisme d'escalade de l'incident du Pont Marco-Polo (Chine).",
        "Marine de porte-avions + aéronavale ; doctrine Base Strike.",
        "Choix Frappe au Nord (URSS) vs Frappe au Sud (Pacifique / ressources)."
      ],
      alt: [
        { id: "jp-demo", ideology: "democracy", ideologyLabel: "Démocratique", sub: "Fédération est-asiatique", name: "Démocratie Taishō restaurée",
          summary: "Démocratie parlementaire et expansion par intégration négociée.",
          overview: "Restaurer la démocratie parlementaire (héritage de l'ère Taishō) et bâtir une puissance asiatique par l'intégration plutôt que la conquête brutale. Tu développes l'industrie, rejoins/formes une faction démocratique, demandes le contrôle des colonies asiatiques par la négociation et peux intégrer tes fantoches pour former la Fédération de la Grande Asie orientale.",
          focus: [
            { name: "Restaurer le gouvernement parlementaire", why: "Monte le soutien démocratique, écarte les militaristes." },
            { name: "Développement industriel", why: "Branche économique : modernise le Japon." },
            { name: "Rejoindre / former une faction démocratique", why: "Diplomatie plutôt que conquête." },
            { name: "Intégration asiatique", why: "Demande le contrôle des colonies, intègre les fantoches." },
            { name: "Fédération de la Grande Asie orientale", why: "Union négociée des nations asiatiques sous leadership japonais." }
          ],
          features: ["Expansion par négociation/intégration plutôt que conquête brutale.", "Peut former la Fédération de la Grande Asie orientale.", "Rejoint les démocraties (potentiellement contre l'Axe).", "Économie renforcée, profil moins agressif."],
          war: [
            { phase: "Années 30", title: "Réformes internes", text: "Stabilise la démocratie, modernise l'industrie. Évite l'enlisement chinois brutal." },
            { phase: "40s", title: "Bloc asiatique", text: "Consolide la Fédération ; positionne-toi vs URSS ou vs l'Axe selon ta faction." }
          ],
          tips: ["Approche diplomatique : gère bien tes relations asiatiques.", "Industrie modernisée + marine forte.", "Évite la guerre de Chine brutale de la voie historique."],
          pitfalls: ["Transition politique délicate face aux militaristes.", "L'intégration négociée prend du temps."] },

        { id: "jp-com", ideology: "communism", ideologyLabel: "Communiste", sub: "Cinquième Internationale", name: "Japon soviétique",
          summary: "Révolution puis Cinquième Internationale rivale du Komintern.",
          overview: "Renverser l'ordre impérial pour un Japon communiste. Tu crées la Cinquième Internationale pour rivaliser avec le Komintern soviétique et fondes l'Union pacifique des Républiques socialistes, dans le but d'affronter et vaincre l'URSS. Après la guerre civile, le leader oriente vers le Groupe de la Conférence (marxiste-léniniste, industrie urbaine) ou la Faction Ouvriers-Paysans (investissement rural).",
          focus: [
            { name: "Monter le mouvement communiste", why: "Radicalise, prépare la révolution." },
            { name: "Guerre civile / révolution", why: "Renverse le régime impérial." },
            { name: "Cinquième Internationale", why: "Rivalise avec le Komintern soviétique." },
            { name: "Choix du leader (Conférence vs Ouvriers-Paysans)", why: "Industrie urbaine marxiste OU réforme rurale." },
            { name: "Union pacifique des RSS", why: "But de guerre : vaincre l'URSS." }
          ],
          features: ["Passe par une guerre civile.", "Crée la Cinquième Internationale (rivale du Komintern).", "Deux sous-voies post-révolution : Conférence (urbain/ML) ou Ouvriers-Paysans (rural).", "Objectif : vaincre l'URSS, pas la rejoindre."],
          war: [
            { phase: "Années 30", title: "Révolution", text: "Gagne la guerre civile, reconstruis sous planification." },
            { phase: "40s", title: "Guerre des rouges", text: "Affronte l'URSS pour le leadership communiste asiatique ; ta marine reste un atout." }
          ],
          tips: ["Choisis ta sous-voie (urbaine vs rurale) selon ton style économique.", "Ta marine reste forte : domine le Pacifique.", "Prépare-toi à affronter l'URSS, pas à t'allier."],
          pitfalls: ["Guerre civile coûteuse.", "Rivaliser avec l'URSS sans la rejoindre = ennemi puissant."] },

        { id: "jp-imp", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Impérial / Shogunat", name: "Restauration impériale",
          summary: "Déposer les fascistes pour l'Empereur ou un Shogunat moderne.",
          overview: "Déposer la clique fasciste militariste pour soit renforcer l'Empereur, soit restaurer un Shogunat moderne. Cette branche prépare la guerre contre l'URSS et peut rejoindre la faction du Reich allemand. Elle se divise en six sous-voies (conseillers, industrie, stabilité/PP, guerre anticommuniste, bonus militaires, annexion de fantoches).",
          focus: [
            { name: "Déposer les fascistes", why: "Écarte la clique militariste au profit du Trône." },
            { name: "Renforcer l'Empereur OU restaurer le Shogunat", why: "Choisis ta forme de pouvoir non-aligné." },
            { name: "Choisir parmi 6 sous-voies", why: "Conseillers / industrie / stabilité / guerre anticommuniste / militaire / annexion des fantoches." },
            { name: "Préparer la guerre contre l'URSS", why: "Orientation Frappe au Nord renforcée." },
            { name: "Rejoindre la faction du Reich", why: "Alignement avec l'Allemagne contre l'URSS." }
          ],
          features: ["Dépose les fascistes au profit de l'Empereur ou d'un Shogunat moderne.", "Six sous-voies thématiques au choix.", "Orientation anti-URSS, alliance possible avec le Reich.", "Conserve la puissance navale impériale."],
          war: [
            { phase: "Années 30", title: "Transition impériale", text: "Stabilise le nouveau régime, choisis tes sous-voies, garde la Chine sous contrôle." },
            { phase: "40s", title: "Frappe au Nord", text: "Avec le Reich, frappe l'URSS depuis la Mandchourie ; ta marine sécurise tes arrières." }
          ],
          tips: ["Choisis tes sous-voies selon ton objectif (industrie vs militaire).", "Coordonne avec l'Allemagne contre l'URSS.", "Annexer tes fantoches gonfle ton industrie/manpower."],
          pitfalls: ["Transition politique à sécuriser.", "Frappe au Nord : sous-estimer l'URSS est fatal."] }
      ]
    },

    "italie": {
      histName: "Italie fasciste de Mussolini (historique)",
      histFeatures: [
        "Industrie nord/sud + slot de recherche (BBA/RT56).",
        "Refontes armée / air / marine.",
        "Position méditerranéenne : Suez, Gibraltar, Malte.",
        "Coordination avec l'Afrika Korps allemand."
      ],
      alt: [
        { id: "it-rome", ideology: "fascism", ideologyLabel: "Fasciste", sub: "Empire impérial", name: "Nouvel Empire romain",
          summary: "Pousser le fascisme jusqu'à recréer l'Empire romain.",
          overview: "Pousser le fascisme jusqu'à sa logique impériale : recréer l'Empire romain. Tu poses des cores sur les anciens territoires impériaux, gagnes des bonus militaires et peux t'allier des nations ibériques ou sud-américaines. Une version surpuissante et expansionniste de l'Italie fasciste.",
          focus: [
            { name: "Ambitions impériales", why: "Oriente le régime vers la restauration de Rome." },
            { name: "Mare Nostrum", why: "Domine la Méditerranée comme un lac romain." },
            { name: "Cores impériaux", why: "Revendique les anciens territoires de l'Empire romain." },
            { name: "Alliances latines", why: "Rapproche-toi des nations ibériques / sud-américaines." }
          ],
          features: ["Cores sur les anciens territoires romains (énorme expansion).", "Bonus militaires impériaux.", "Alliances possibles avec l'Ibérie et l'Amérique latine.", "Reste dans l'Axe mais avec ses propres grandes ambitions."],
          war: [
            { phase: "Années 30", title: "Préparer l'Empire", text: "Monte l'industrie/armée, sécurise l'Éthiopie, interviens en Espagne." },
            { phase: "40s", title: "Mare Nostrum", text: "Prends l'Afrique du Nord, les Balkans, le Levant — reconstitue l'Empire autour de la Méditerranée." }
          ],
          tips: ["Coordonne avec l'Allemagne au début, puis affirme tes conquêtes.", "Montagnards/marines pour le terrain méditerranéen.", "Couverture aérienne pour ta marine face à la Royal Navy."],
          pitfalls: ["Ambitions énormes : ne surextensionne pas sans industrie.", "Risque de t'éparpiller sur trop de fronts."] },

        { id: "it-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Maison de Savoie", name: "Monarchie de Savoie",
          summary: "Écarter Mussolini pour la Maison de Savoie, avec soutien papal.",
          overview: "Écarter Mussolini au profit de la Maison de Savoie (Victor-Emmanuel III ou Umberto II). Tu formes soit une monarchie constitutionnelle (Roi ou Premier ministre au pouvoir), soit une monarchie absolue, et tu demandes le soutien du Pape pour des bonus. Une Italie non-alignée, libérée du fascisme.",
          focus: [
            { name: "Restaurer l'autorité de la Couronne", why: "La Maison de Savoie reprend le pouvoir." },
            { name: "Victor-Emmanuel III / Umberto II", why: "Choisis ton monarque." },
            { name: "Monarchie constitutionnelle OU absolue", why: "Roi/PM au pouvoir, ou pouvoir absolu au Roi." },
            { name: "Soutien du Pape", why: "Bonus diplomatiques / de stabilité via le Vatican." }
          ],
          features: ["Maison de Savoie au pouvoir, Italie non-alignée.", "Monarchie constitutionnelle ou absolue au choix.", "Soutien papal pour des bonus.", "Diplomatie plus libre que dans l'Axe."],
          war: [
            { phase: "Années 30", title: "Transition royale", text: "Stabilise le régime, monte l'industrie/marine." },
            { phase: "40s", title: "Voie indépendante", text: "Reste neutre, rejoins un camp, ou joue la Méditerranée pour toi-même." }
          ],
          tips: ["Le soutien papal aide ta stabilité.", "Libre de tes alliances : choisis le camp gagnant.", "Investis dans la marine pour peser en Méditerranée."],
          pitfalls: ["Transition à sécuriser.", "Sans l'Axe, plus isolé au départ."] },

        { id: "it-com", ideology: "communism", ideologyLabel: "Communiste", sub: "Union nationale italienne", name: "Italie communiste",
          summary: "Renverser le fascisme pour une Italie communiste méditerranéenne.",
          overview: "Renverser le fascisme pour une Italie communiste. Tu peux rejoindre la faction soviétique ou créer une faction indépendante avec d'autres nations communistes hors faction, et former l'Union nationale italienne.",
          focus: [
            { name: "Monter le mouvement communiste", why: "Radicalise contre le fascisme." },
            { name: "Révolution", why: "Renverse Mussolini." },
            { name: "Komintern OU faction indépendante", why: "Allie l'URSS ou crée ta propre faction." },
            { name: "Union nationale italienne", why: "Consolide le régime socialiste." }
          ],
          features: ["Choix : rejoindre l'URSS ou faction communiste indépendante.", "Forme l'Union nationale italienne.", "Profil révolutionnaire méditerranéen.", "Peut communiser les voisins."],
          war: [
            { phase: "Années 30", title: "Révolution", text: "Renverse le fascisme, reconstruis." },
            { phase: "40s", title: "Méditerranée rouge", text: "Avec/sans l'URSS, défie l'Axe et les Alliés en Méditerranée." }
          ],
          tips: ["Décide tôt URSS vs faction indépendante.", "Monte l'industrie italienne faible avant de te battre.", "Marine + couverture aérienne pour la Méditerranée."],
          pitfalls: ["Industrie faible : rattrape avant d'agir.", "Isolement possible selon tes choix de faction."] },

        { id: "it-demo", ideology: "democracy", ideologyLabel: "Démocratique", sub: "République", name: "République italienne",
          summary: "Renverser le fascisme pour une Italie démocratique alliée à l'Ouest.",
          overview: "Renverser le fascisme pour une Italie démocratique. Tu peux rejoindre les Alliés ou former une nouvelle faction avec les démocraties européennes proches.",
          focus: [
            { name: "Opposition démocratique", why: "Monte le soutien démocrate contre Mussolini." },
            { name: "Transition démocratique", why: "Renverse le fascisme." },
            { name: "Rejoindre les Alliés OU faction démocratique", why: "Choisis ton camp occidental." }
          ],
          features: ["Rejoint les Alliés ou forme une faction démocratique européenne.", "Profil défensif/diplomatique.", "Italie libérée du fascisme, alignée à l'Ouest.", "Bonus de stabilité démocratique."],
          war: [
            { phase: "Années 30", title: "Transition", text: "Stabilise la démocratie, monte l'industrie." },
            { phase: "40s", title: "Aux côtés des Alliés", text: "Contribue à l'effort allié en Méditerranée contre l'Axe." }
          ],
          tips: ["Allie-toi aux démocraties pour compenser ta faiblesse.", "Monte l'industrie d'abord.", "La Méditerranée reste ton théâtre clé."],
          pitfalls: ["Italie isolée si tu tardes à rejoindre une faction.", "Industrie faible à gérer."] }
      ]
    },

    "france": {
      histName: "IIIe République (historique)",
      histFeatures: [
        "Résorber le 'Gouvernement désuni' (stabilité / PP).",
        "Fortifier les Ardennes et la frontière belge (pas seulement la Maginot).",
        "Réserve blindée mobile pour colmater les percées.",
        "Tenir 1940 jusqu'à l'épuisement allemand."
      ],
      alt: [
        { id: "fr-com", ideology: "communism", ideologyLabel: "Communiste", sub: "Front populaire radical", name: "France révolutionnaire",
          summary: "Radicaliser le Front populaire jusqu'à une France communiste.",
          overview: "Radicaliser le Front populaire jusqu'à une France communiste. La branche industrielle de gauche ajoute des usines et mène à la sous-voie communiste : gains de manpower et de PP, section 'Réconciliation' (stabilité/PP), coalition antifasciste (alliances balkaniques), puis 'Révolution jusqu'au bout' (war support + guerre civile) et buts de guerre contre le Royaume-Uni, l'Espagne, l'Allemagne et l'Italie.",
          focus: [
            { name: "Branche industrielle de gauche", why: "Ajoute des usines et oriente vers le communisme." },
            { name: "Réconciliation", why: "Gagne stabilité et PP." },
            { name: "Coalition antifasciste", why: "Alliances avec communistes/démocrates balkaniques." },
            { name: "Révolution jusqu'au bout", why: "War support + guerre civile pour radicaliser." },
            { name: "Loyauté à la cause", why: "Buts de guerre vs UK, Espagne, Allemagne, Italie." }
          ],
          features: ["Gains de manpower et de PP.", "Passe par une guerre civile ('Révolution jusqu'au bout').", "Coalition antifasciste avec les Balkans.", "Buts de guerre offensifs (UK, Espagne, Allemagne, Italie)."],
          war: [
            { phase: "1936-38", title: "Radicalisation", text: "Monte l'industrie de gauche, gère la guerre civile, consolide." },
            { phase: "1939+", title: "Croisade antifasciste", text: "Avec tes alliés, frappe l'Italie et l'Espagne fascistes, puis l'Allemagne." }
          ],
          tips: ["Stabilise via 'Réconciliation' avant de te lancer.", "Allie-toi aux Balkans pour ouvrir des fronts.", "Gère la guerre civile sans saborder ton industrie."],
          pitfalls: ["Guerre civile au pire moment (menace allemande proche).", "Buts de guerre tous azimuts : ne combats pas tout le monde à la fois."] },

        { id: "fr-fascist", ideology: "fascism", ideologyLabel: "Fasciste", sub: "Sous-voie autoritaire", name: "France autoritaire",
          summary: "Régime autoritaire militarisé via la branche construction de droite.",
          overview: "Le côté droit de la branche industrielle (vitesse de construction) mène aux sous-voies fasciste et monarchiste. En fasciste, tu transformes la France en régime autoritaire militarisé, capable de réarmer librement et de mener une politique étrangère agressive ou de s'aligner sur l'Axe.",
          focus: [
            { name: "Branche industrielle de droite (construction)", why: "Développe la vitesse de construction, ouvre fasciste/monarchiste." },
            { name: "Monter le mouvement autoritaire", why: "Soutien et stabilité du régime." },
            { name: "Bascule fasciste", why: "La France devient autoritaire." },
            { name: "Réarmement agressif", why: "Mobilisation et politique étrangère offensive." }
          ],
          features: ["Bonus de vitesse de construction (branche de droite).", "Régime autoritaire militarisé.", "Réarmement libéré des contraintes démocratiques.", "Alignement avec l'Axe ou voie indépendante possible."],
          war: [
            { phase: "1936-38", title: "Réarmement autoritaire", text: "Stabilise le régime, réarme vite, fortifie quand même les Ardennes." },
            { phase: "1939+", title: "Politique de puissance", text: "Revanche contre l'Allemagne, ou alignement et expansion." }
          ],
          tips: ["Profite de la branche construction pour fortifier ET industrialiser.", "Décide tôt : anti-Allemagne ou pro-Axe.", "Garde une réserve blindée quelle que soit ta voie."],
          pitfalls: ["Bascule politique à sécuriser.", "Ne néglige pas la défense des Ardennes même en réarmant."] },

        { id: "fr-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Restauration", name: "Restauration monarchique",
          summary: "Restaurer une monarchie : France non-alignée et indépendante.",
          overview: "L'autre sous-voie du côté droit : restaurer une monarchie en France (légitimiste/orléaniste, voire la voie napoléonienne mentionnée par RT56). Une France non-alignée, recentrée sur la stabilité interne et une politique étrangère indépendante.",
          focus: [
            { name: "Branche industrielle de droite (construction)", why: "Ouvre la sous-voie monarchiste." },
            { name: "Mouvement de restauration", why: "Monte le soutien monarchiste." },
            { name: "Couronner le souverain", why: "Restaure la monarchie (la voie napoléonienne est réputée la plus faible)." },
            { name: "Stabilité nationale", why: "Consolide le régime, politique étrangère indépendante." }
          ],
          features: ["France non-alignée monarchiste.", "Bonus de construction (branche de droite).", "Politique étrangère indépendante.", "La sous-voie napoléonienne est jugée faible : préfère la restauration classique."],
          war: [
            { phase: "1936-38", title: "Restauration", text: "Stabilise, restaure la monarchie, fortifie les Ardennes." },
            { phase: "1939+", title: "Voie indépendante", text: "Défends-toi de l'Allemagne ou joue ta propre carte diplomatique." }
          ],
          tips: ["Exploite la branche construction pour fortifier vite.", "Reste flexible sur tes alliances.", "Garde la priorité défensive face à l'Allemagne."],
          pitfalls: ["Voie napoléonienne peu performante.", "Isolement diplomatique si tu quittes les Alliés."] }
      ]
    }
  },

  /* ===================== VOIES IDÉOLOGIQUES — VANILLA (patch 1.19, tous DLC) =====================
     Voies réelles des arbres vanilla (Götterdämmerung, No Step Back, Man the Guns,
     By Blood Alone, La Résistance). La voie historique réutilise countries[key]. */
  vanillaPaths: {

    "allemagne": {
      histName: "Reich nazi (historique)",
      histFeatures: [
        "Cercle intérieur (Speer / Göring / Himmler) : 3 Reichsleiters peuvent supplanter Hitler (Götterdämmerung).",
        "Anschluss + Sudètes + Tchéquie sans guerre, puis la Pologne déclenche le conflit.",
        "V-armes, jets He-162 et technologies secrètes.",
        "Reichskommissariats sur les territoires conquis (voie von Neurath)."
      ],
      alt: [
        { id: "de-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Wilhelm II / Kaiserreich", name: "Restauration de l'Empire allemand",
          summary: "Branche d'opposition : guerre civile, puis restauration de Guillaume II.",
          overview: "La branche d'opposition (Götterdämmerung) déclenche une guerre civile contre les nazis. Tu restaures la monarchie sous Guillaume II et recrées l'Empire allemand de 1918. Buts de guerre contre le Royaume-Uni et la France, possibilité de restaurer les monarchies italienne et austro-hongroise. Tu peux même te subordonner au Royaume-Uni et l'allier contre une France communiste.",
          focus: [
            { name: "Déstabiliser le régime nazi", why: "Monte le soutien monarchiste via la branche d'opposition." },
            { name: "Guerre civile contre les nazis", why: "Renverse Hitler ; tu sors affaibli mais légitime." },
            { name: "Restaurer Guillaume II", why: "Recrée l'Empire allemand (Kaiserreich)." },
            { name: "Reconstruction (industrie + manpower)", why: "Compense les pertes de la guerre civile." },
            { name: "Restaurer les monarchies alliées (Autriche-Hongrie, Italie)", why: "Reforme un bloc monarchiste en Europe centrale." },
            { name: "Croisade anticommuniste", why: "Buts de guerre à l'est ; option d'alliance avec le UK contre une France communiste." }
          ],
          features: ["Passe par une guerre civile (branche d'opposition Götterdämmerung).", "Buts de guerre contre le Royaume-Uni ET la France.", "Peut restaurer l'Autriche-Hongrie et la monarchie italienne.", "Option originale : se subordonner au UK et l'allier contre la France communiste."],
          war: [
            { phase: "1936-37", title: "Guerre civile", text: "Gagne la guerre civile contre les nazis (sécurise les régions industrielles), puis reconstruis." },
            { phase: "1938-40", title: "Reconquête", text: "Buts de guerre contre la France/UK : refais 1914-18 avec les outils du blitzkrieg." },
            { phase: "1941+", title: "Croisade à l'est", text: "Avec tes alliés monarchistes, écrase l'URSS (encerclements, supply, hiver)." }
          ],
          tips: ["Sécurise l'industrie DÈS la guerre civile.", "Reconstruis avant de te lancer à l'ouest.", "Les alliés monarchistes allègent ton front."],
          pitfalls: ["Sous-estimer le coût de la guerre civile.", "Te lancer trop tôt sans armée reconstruite."] },

        { id: "de-demo", ideology: "democracy", ideologyLabel: "Démocratique", sub: "Monarchie constitutionnelle", name: "Allemagne démocratique",
          summary: "Guerre civile, puis monarchie constitutionnelle (Wilhelm II ou III).",
          overview: "La branche d'opposition permet une guerre civile pour renverser Hitler et créer une monarchie constitutionnelle (sous Guillaume II ou Guillaume III). Une Allemagne démocratique réintégrée à l'Europe occidentale.",
          focus: [
            { name: "Opposition démocratique", why: "Monte le soutien démocrate via la branche d'opposition." },
            { name: "Guerre civile", why: "Renverse les nazis." },
            { name: "Monarchie constitutionnelle (Wilhelm II / III)", why: "Établis un régime démocratique sous la Couronne." },
            { name: "Reconstruction", why: "Compense les pertes de la guerre civile." },
            { name: "Rapprochement occidental", why: "Aligne-toi sur les démocraties." }
          ],
          features: ["Passe par une guerre civile.", "Monarchie constitutionnelle (Guillaume II ou III).", "Profil démocratique/occidental.", "Allemagne non-agressive réintégrée à l'Europe."],
          war: [
            { phase: "1936-37", title: "Guerre civile", text: "Bats les nazis, reconstruis." },
            { phase: "1938+", title: "Bloc occidental", text: "Aligne-toi avec les démocraties contre l'Axe résiduel et surveille l'URSS." }
          ],
          tips: ["Reconstruis avant toute action.", "Allie-toi aux démocraties.", "Laisse l'URSS et l'Axe résiduel s'user."],
          pitfalls: ["Guerre civile mal gérée = économie ruinée.", "Passivité prolongée."] },

        { id: "de-com", ideology: "communism", ideologyLabel: "Communiste", sub: "KPD", name: "Allemagne soviétique",
          summary: "Guerre civile pour une Allemagne communiste (gauche = espionnage, droite = militaire).",
          overview: "La sous-branche communiste prépare une guerre civile pour convertir l'Allemagne au communisme. Le côté gauche de la branche développe l'agence de renseignement, le côté droit se concentre sur le militaire.",
          focus: [
            { name: "Renforcer le KPD", why: "Monte le soutien communiste." },
            { name: "Préparer la guerre civile", why: "Choisis l'axe gauche (renseignement) ou droite (militaire)." },
            { name: "Révolution communiste", why: "Convertis l'Allemagne au communisme." },
            { name: "Reconstruction socialiste", why: "Réindustrialise sous planification." },
            { name: "Exporter la révolution", why: "Buts de guerre pour communiser l'Europe." }
          ],
          features: ["Passe par une guerre civile.", "Côté gauche = agence de renseignement, côté droit = militaire.", "Révolution communiste allemande.", "Peut s'aligner sur l'URSS ou mener sa propre voie."],
          war: [
            { phase: "1936-37", title: "Révolution", text: "Gagne la guerre civile, reconstruis." },
            { phase: "1938+", title: "Révolution européenne", text: "Avec/sans l'URSS, abats l'Ouest et l'Axe fasciste." }
          ],
          tips: ["Choisis tôt gauche (espionnage) vs droite (militaire).", "Reconstruis avant d'exporter la révolution.", "Allemagne + URSS rouges = bloc redoutable."],
          pitfalls: ["Guerre civile coûteuse.", "Isolement sans l'URSS."] }
      ]
    },

    "urss": {
      histName: "URSS de Staline (historique)",
      histFeatures: [
        "Équilibrer la paranoïa de Staline, lancer la Grande Purge, modifier le Politburo.",
        "Plans quinquennaux : industrialisation massive.",
        "Défense en profondeur puis Deep Battle.",
        "Manpower et espace quasi illimités."
      ],
      alt: [
        { id: "su-trotsky", ideology: "communism", ideologyLabel: "Communiste", sub: "Opposition de gauche", name: "Révolution permanente (Trotsky)",
          summary: "NSB : Trotsky par guerre civile, puis révolution mondiale ou décentralisation.",
          overview: "No Step Back — place Trotsky à la tête de l'URSS via une guerre civile. Ensuite, tu peux fomenter des soulèvements communistes à l'étranger et libérer des nations internes de l'URSS. La gauche répand le socialisme révolutionnaire à travers le monde, ou décentralise totalement l'URSS pour accorder plus d'autonomie à ses états internes.",
          focus: [
            { name: "Soutenir Trotsky", why: "Monte l'opposition de gauche contre Staline." },
            { name: "Guerre civile", why: "Place Trotsky au pouvoir." },
            { name: "Fomenter des soulèvements à l'étranger", why: "Déclenche des révolutions chez les voisins." },
            { name: "Révolution mondiale OU décentralisation", why: "Répands le socialisme, ou autonomise les états soviétiques." }
          ],
          features: ["Passe par une guerre civile.", "Fomente des soulèvements communistes à l'étranger.", "Peut libérer/décentraliser les états internes de l'URSS.", "Orientation révolution mondiale."],
          war: [
            { phase: "1936", title: "Guerre civile", text: "Place Trotsky au pouvoir." },
            { phase: "1937+", title: "Révolution mondiale", text: "Déclenche et soutiens des révolutions chez tes voisins ; exploite ton manpower." }
          ],
          tips: ["Reconstruis l'industrie après la guerre civile.", "Les soulèvements affaiblissent tes ennemis de l'intérieur.", "Exploite ton manpower colossal."],
          pitfalls: ["Guerre civile à gérer.", "La décentralisation peut affaiblir ton contrôle."] },

        { id: "su-boukharine", ideology: "communism", ideologyLabel: "Communiste", sub: "Opposition de droite", name: "NEP — puissance économique (Boukharine)",
          summary: "NSB : Boukharine par guerre civile ou assassinat de Staline ; loi NEP, économie surpuissante.",
          overview: "No Step Back — place Boukharine à la tête via une guerre civile OU un coup (assassinat de Staline). Débloque la Nouvelle politique économique (NEP) comme nouvelle loi économique. La droite transforme l'URSS en puissance économique capable de rivaliser avec les USA.",
          focus: [
            { name: "Soutenir Boukharine", why: "Monte l'opposition de droite contre Staline." },
            { name: "Guerre civile OU assassinat de Staline", why: "Deux moyens d'accéder au pouvoir." },
            { name: "Nouvelle politique économique (NEP)", why: "Loi économique unique : boost industriel/commercial." },
            { name: "Puissance économique", why: "Rivalise économiquement avec les USA." }
          ],
          features: ["Accès via guerre civile OU coup (assassinat de Staline).", "Débloque la loi économique NEP.", "Transforme l'URSS en puissance économique.", "Profil industriel et commercial fort."],
          war: [
            { phase: "1936", title: "Prise de pouvoir", text: "Coup (assassinat) ou guerre civile selon ta préparation." },
            { phase: "1941+", title: "Barbarossa et au-delà", text: "Avec une économie surpuissante, survis à l'Axe puis domine." }
          ],
          tips: ["Le coup (assassinat) évite une longue guerre civile si bien préparé.", "Exploite la NEP pour ton industrie.", "Économie forte = grande armée."],
          pitfalls: ["Rater le coup → guerre civile.", "Ne néglige pas l'armée derrière l'économie."] },

        { id: "su-tsar", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Russie blanche / Théocratie", name: "Restauration tsariste",
          summary: "NSB : restaurer le Tsar — mais perte de toute la hiérarchie militaire (Joukov, Koniev).",
          overview: "No Step Back — restaure le Tsar (ou une théocratie / Russie blanche). ⚠️ Cette voie décime toute la hiérarchie militaire : tu dis adieu à tes grands généraux (Joukov, Koniev). Une Russie non-alignée nationaliste, puissante en potentiel mais militairement amputée au départ — à reconstruire de zéro.",
          focus: [
            { name: "Mouvement de restauration", why: "Monte le soutien monarchiste / blanc." },
            { name: "Guerre civile contre les bolcheviks", why: "Renverse le régime soviétique." },
            { name: "Restaurer le Tsar (ou théocratie)", why: "Choisis ta forme de régime non-aligné." },
            { name: "Reconstruire le commandement", why: "Tu as perdu tes généraux d'élite : reforme une hiérarchie." },
            { name: "Ambitions nationalistes russes", why: "Buts de guerre pour récupérer les pertes de 1918." }
          ],
          features: ["Passe par une guerre civile.", "⚠️ Décime la hiérarchie militaire : perte de Joukov, Koniev, etc.", "Russie blanche, théocratie ou monarchie non-alignée.", "Énorme potentiel mais commandement à reconstruire."],
          war: [
            { phase: "1936-37", title: "Guerre civile blanche", text: "Bats les bolcheviks, restaure l'Empire, reconstruis l'armée ET le commandement." },
            { phase: "1939+", title: "La nouvelle Russie", text: "Avec ton manpower, choisis tes ennemis ; mais tes généraux sont médiocres au départ." }
          ],
          tips: ["Forme et entraîne de nouveaux généraux au plus vite (XP de combat).", "Ton manpower reste colossal.", "Diplomatie libre : choisis tes alliances."],
          pitfalls: ["Perte de tes généraux d'élite : ton armée plafonne au début.", "Guerre civile longue si le soutien est faible."] }
      ]
    },

    "usa": {
      histName: "Démocratie de Roosevelt (historique)",
      histFeatures: [
        "Lever les lois de neutralité pour mobiliser l'économie.",
        "Industrie potentielle n°1 du jeu.",
        "Lend-Lease pour soutenir URSS / Royaume-Uni.",
        "Entrée en guerre via Pearl Harbor (Pacifique) puis Jour J (Europe)."
      ],
      alt: [
        { id: "us-com", ideology: "communism", ideologyLabel: "Communiste", sub: "via guerre civile", name: "États communistes d'Amérique",
          summary: "Branche gauche (New Deal) → guerre civile → CSA, allié URSS/Chine, décolonisation.",
          overview: "Branche de gauche (via 'Continue the New Deal' puis 'Suspend the Persecution'). Tu changes progressivement le parti vers le communisme et démantèles le capitalisme pour former les États communistes d'Amérique. Prendre 'Full Desegregation' ou 'Union Representation Act' déclenche une guerre civile. Ensuite : alliance avec l'URSS ou la Chine communiste, décolonisation forcée du Pacifique et guerre contre les nations européennes pour briser les monarchies et empires coloniaux.",
          focus: [
            { name: "Continue the New Deal", why: "Ouvre la branche de gauche (prérequis)." },
            { name: "Suspend the Persecution", why: "Engage la conversion vers le communisme." },
            { name: "Full Desegregation / Union Representation Act", why: "Déclenche la guerre civile." },
            { name: "États communistes d'Amérique", why: "Forme le nouveau régime socialiste." },
            { name: "Alliance + décolonisation", why: "Allie l'URSS/Chine, décolonise le Pacifique, guerre aux empires coloniaux." }
          ],
          features: ["Mutuellement exclusif avec la voie fasciste.", "Guerre civile (Full Desegregation / Union Representation Act).", "Forme les États communistes d'Amérique.", "Allie l'URSS ou la Chine communiste ; guerre aux empires coloniaux européens."],
          war: [
            { phase: "Fin années 30", title: "Guerre civile", text: "Remporte la guerre civile (ton industrie loyaliste est clé), consolide le régime." },
            { phase: "40s", title: "Révolution mondiale", text: "Avec l'URSS/Chine, décolonise le Pacifique et abats les empires coloniaux." }
          ],
          tips: ["Ton industrie reste énorme : domine la production.", "Choisis URSS ou Chine comme allié principal.", "Sécurise le continent avant de projeter outre-mer."],
          pitfalls: ["La guerre civile ampute ton potentiel un temps.", "Affronter les empires coloniaux ET l'Axe est ambitieux."] },

        { id: "us-fascist", ideology: "fascism", ideologyLabel: "Fasciste", sub: "America First / Silver Shirts", name: "Amérique fasciste",
          summary: "Branche droite (Gold Standard) → Silver Shirts → Ten-Million-March → guerre civile.",
          overview: "Branche de droite (via 'Reestablish the Gold Standard' puis 'America First'). Prendre 'Voter Registration Act' ou 'Ally With the Silver Shirts' déclenche l'événement 'Protests in the Capital', suivi de 'The Ten-Million-March' : un compte à rebours de 280 jours mène à la guerre civile. Régime fasciste expansionniste.",
          focus: [
            { name: "Reestablish the Gold Standard", why: "Ouvre la branche de droite (prérequis)." },
            { name: "America First", why: "Engage la conversion vers le fascisme." },
            { name: "Voter Registration Act / Ally With the Silver Shirts", why: "Déclenche 'Protests in the Capital' puis 'The Ten-Million-March'." },
            { name: "Guerre civile (compte à rebours 280 jours)", why: "Le Ten-Million-March lance le décompte vers la guerre civile." },
            { name: "Expansion continentale", why: "Régime autoritaire, réarmement et politique agressive." }
          ],
          features: ["Mutuellement exclusif avec la voie communiste.", "Guerre civile via les Silver Shirts / Ten-Million-March (~280 jours).", "Régime fasciste autoritaire.", "Réarmement libre + expansion continentale (Canada, Amérique latine)."],
          war: [
            { phase: "Fin années 30", title: "Guerre civile", text: "Remporte la guerre civile, mobilise l'économie sans contraintes." },
            { phase: "40s", title: "Hégémonie", text: "Domine le continent puis projette ta puissance outre-mer." }
          ],
          tips: ["Prépare la guerre civile (le décompte de 280 jours te laisse t'armer).", "Sécurise le continent d'abord.", "Industrie + agressivité = puissance redoutable."],
          pitfalls: ["Tu peux te mettre le monde à dos.", "La guerre civile coûte du temps et du territoire."] }
      ]
    },

    "royaume-uni": {
      histName: "Démocratie / Empire (historique)",
      histFeatures: [
        "Royal Navy : la plus grande flotte du jeu.",
        "Gagner la bataille d'Angleterre (chasseurs + radar + DCA).",
        "Tenir la Méditerranée et l'Afrique du Nord.",
        "Débarquements en Europe avec les USA."
      ],
      alt: [
        { id: "uk-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Crise de l'abdication", name: "Édouard VIII, monarque absolu",
          summary: "Man the Guns : le parti du Roi via la crise Wallis Simpson ; aligné sur l'Allemagne.",
          overview: "Le parti du Roi (Man the Guns) — une chaîne d'événements démarre mi-1936 sur l'intention d'Édouard VIII d'épouser l'Américaine Wallis Simpson. Maintiens le Roi et fais-en un monarque absolu. Cette voie s'aligne sur l'Allemagne, obtient des buts de guerre contre l'Italie et l'URSS, et même un but de guerre contre les USA pour y réinstaller une monarchie.",
          focus: [
            { name: "Soutenir Édouard VIII (crise de l'abdication)", why: "Gère la chaîne d'événements du mariage pour garder le Roi." },
            { name: "Le parti du Roi", why: "Le Roi rallie ses partisans pour un parti à sa botte." },
            { name: "Monarchie absolue", why: "Concentre le pouvoir entre les mains du Roi." },
            { name: "Alignement avec l'Allemagne", why: "Buts de guerre vs Italie/URSS." },
            { name: "Monarchie américaine (optionnel)", why: "But de guerre contre les USA." }
          ],
          features: ["Déclenché par la crise de l'abdication (mariage Wallis Simpson, mi-1936).", "Monarque absolu non-aligné, aligné sur l'Allemagne.", "Buts de guerre contre l'Italie et l'URSS.", "But de guerre optionnel contre les USA (monarchie américaine). Garde la pleine Royal Navy."],
          war: [
            { phase: "Fin années 30", title: "Consolidation royale", text: "Gère la crise, instaure la monarchie absolue, réarme avec la pleine Royal Navy." },
            { phase: "40s", title: "Aux côtés du Reich", text: "Avec l'Allemagne, frappe l'URSS et l'Italie ; ta marine domine les mers." }
          ],
          tips: ["Tu gardes la pleine Royal Navy sans la combattre.", "Aligné avec l'Allemagne : plus d'URSS occidentale à craindre.", "Le but de guerre US est colossal : prépare une vraie flotte de débarquement."],
          pitfalls: ["Gère la chaîne d'événements de l'abdication.", "Une guerre contre les USA est énorme."] },

        { id: "uk-fascist", ideology: "fascism", ideologyLabel: "Fasciste", sub: "Mosley / Blackshirts", name: "Grande-Bretagne mosleyiste",
          summary: "Le Roi dirige Mosley ; Blackshirt Marches pour sécuriser l'île état par état.",
          overview: "Via le parti du Roi, celui-ci peut diriger Oswald Mosley pendant la crise. Les 'Blackshirt Marches' sont la clé : après 'Organize the Blackshirts', une série de décisions permet de sécuriser le Royaume-Uni état par état pour basculer dans le fascisme.",
          focus: [
            { name: "Le parti du Roi → Mosley", why: "Le Roi rallie Mosley pendant la crise." },
            { name: "Organize the Blackshirts", why: "Débloque les décisions de prise de contrôle état par état." },
            { name: "Blackshirt Marches (décisions)", why: "Sécurise la Grande-Bretagne région par région." },
            { name: "Bascule fasciste", why: "Le Royaume-Uni devient fasciste." }
          ],
          features: ["Passe par le parti du Roi puis Mosley.", "Bascule par décisions (Blackshirt Marches, état par état).", "Garde l'Empire et la Royal Navy intacts.", "Peut rejoindre l'Axe ou jouer indépendant."],
          war: [
            { phase: "Fin années 30", title: "Prise de pouvoir interne", text: "Sécurise les états via les Blackshirt Marches, bascule fasciste." },
            { phase: "40s", title: "Empire fasciste", text: "Choisis tes alliances avec la pleine Royal Navy." }
          ],
          tips: ["Sécurise les états méthodiquement (décisions).", "Tu conserves l'Empire et la marine : énorme atout.", "Décide tôt : Axe ou voie indépendante."],
          pitfalls: ["La prise de contrôle prend du temps.", "Stabilité à surveiller pendant la bascule."] },

        { id: "uk-com", ideology: "communism", ideologyLabel: "Communiste", sub: "CPGB", name: "Grande-Bretagne socialiste",
          summary: "UK communiste : allié URSS ou faction propre ; guerre finale vs Allemagne et USA.",
          overview: "La sous-branche communiste fait basculer le Royaume-Uni dans le communisme. Tu choisis ensuite d'allier l'URSS ou de former une nouvelle faction pour communiser d'autres nations européennes, avec pour but final la guerre contre l'Allemagne ET les USA.",
          focus: [
            { name: "Monter le mouvement communiste", why: "Radicalise l'opinion (CPGB)." },
            { name: "Bascule communiste", why: "Le Royaume-Uni devient socialiste." },
            { name: "Komintern OU faction indépendante", why: "Allie l'URSS ou crée ta propre internationale." },
            { name: "Communiser l'Europe", why: "Buts de guerre pour répandre le communisme." }
          ],
          features: ["Choix : rejoindre l'URSS ou faction communiste indépendante.", "But final : guerre contre l'Allemagne ET les USA.", "Communise les nations européennes.", "Garde l'Empire et la Royal Navy comme leviers."],
          war: [
            { phase: "Fin années 30", title: "Révolution + alliances", text: "Bascule, choisis tes alliés, réarme." },
            { phase: "40s", title: "Croisade rouge", text: "Avec/sans l'URSS, abats l'Axe puis défie les USA." }
          ],
          tips: ["Décide tôt URSS vs faction indépendante.", "Ta marine reste dominante.", "UK + URSS rouges = bloc écrasant."],
          pitfalls: ["Affronter Allemagne ET USA est très ambitieux.", "Isolement sans l'URSS."] }
      ]
    },

    "japon": {
      histName: "Militaristes Shōwa (historique)",
      histFeatures: [
        "Purge de la faction Kōdōha, contrôle des zaibatsus.",
        "Mécanisme d'escalade de l'incident du Pont Marco-Polo (Chine).",
        "Marine de porte-avions + aéronavale ; doctrine Base Strike.",
        "Choix Frappe au Nord (URSS) vs Frappe au Sud (Pacifique / ressources)."
      ],
      alt: [
        { id: "jp-demo", ideology: "democracy", ideologyLabel: "Démocratique", sub: "Monarchie constitutionnelle", name: "Démocratie restaurée",
          summary: "Guerre civile vs fascistes ; monarchie constitutionnelle, gardes marine + armée.",
          overview: "Une branche déclenche une guerre civile contre les fascistes (infiltration des états + ralliement des officiers) et installe une monarchie constitutionnelle. Tu rejoins les Alliés ou formes ta propre faction (Organisation du traité du Pacifique occidental). Tu dois libérer la Corée et le Mandchoukouo (qui devient indépendant et récupère Corée/Mengjiang), MAIS en échange tu peux vassaliser/annexer les Philippines, les Indes néerlandaises, la Malaisie britannique et l'Indochine. Avantage clé : tu conserves marine ET armée.",
          focus: [
            { name: "Infiltrer les états / rallier les officiers", why: "Prépare la bascule démocratique." },
            { name: "Guerre civile contre les fascistes", why: "Renverse la clique militariste." },
            { name: "Monarchie constitutionnelle", why: "Installe le régime démocratique sous l'Empereur." },
            { name: "Alliés OU Traité du Pacifique occidental (WPTO)", why: "Choisis ta faction." },
            { name: "Réorganisation coloniale", why: "Libère Corée/Mandchoukouo, mais vassalise Philippines/DEI/Malaisie/Indochine." }
          ],
          features: ["Passe par une guerre civile (mais tu gardes marine ET armée).", "Monarchie constitutionnelle ; Alliés ou WPTO.", "Perds Corée/Mandchoukouo (indépendant), mais gains possibles : Philippines, Indes néerlandaises, Malaisie, Indochine.", "Profil moins agressif, expansion plus négociée."],
          war: [
            { phase: "Années 30", title: "Guerre civile", text: "Renverse les fascistes ; tu conserves ta flotte et ton armée." },
            { phase: "40s", title: "Bloc pacifique", text: "Consolide ta sphère (vassaux du Sud-Est asiatique) ; positionne-toi vs l'Axe ou l'URSS." }
          ],
          tips: ["Avantage majeur : tu gardes la marine ET l'armée (contrairement au communiste).", "Compense la perte du Mandchoukouo par les conquêtes du Sud.", "Choisis Alliés vs WPTO selon ta partie."],
          pitfalls: ["Perte du Mandchoukouo et de la Corée.", "Guerre civile à remporter d'abord."] },

        { id: "jp-com", ideology: "communism", ideologyLabel: "Communiste", sub: "voie la plus dure", name: "Japon communiste",
          summary: "La voie la plus punitive : même victorieux, tu perds la marine, les colonies et les généraux.",
          overview: "La voie la PLUS difficile de l'arbre japonais. Elle provoque une guerre civile, et même si les communistes l'emportent, TOUTE la marine japonaise, toutes les colonies (Corée, Mengjiang) et la plupart des généraux/maréchaux passent au Mandchoukouo (qui devient indépendant). À réserver au défi ou au roleplay.",
          focus: [
            { name: "Monter le mouvement communiste", why: "Radicalise, prépare la révolution." },
            { name: "Guerre civile", why: "La plus dure du jeu : tu perds énormément même en gagnant." },
            { name: "Reconstruction socialiste", why: "Reconstruis une marine et un commandement de zéro." },
            { name: "Révolution asiatique", why: "Oriente-toi contre l'URSS ou les puissances coloniales." }
          ],
          features: ["⚠️ Voie la plus punitive du jeu.", "Même victorieux : PERTE de la marine entière + colonies + généraux au profit d'un Mandchoukouo indépendant.", "Tu repars quasiment de zéro militairement.", "À réserver au défi / roleplay."],
          war: [
            { phase: "Années 30", title: "Révolution dévastatrice", text: "Gagne la guerre civile au prix de ta flotte et de tes généraux ; reconstruis tout." },
            { phase: "40s", title: "Reconstruction", text: "Rebâtis une marine et une armée, puis choisis tes batailles prudemment." }
          ],
          tips: ["Ne choisis cette voie que pour le défi.", "Prépare-toi à reconstruire la marine de zéro.", "Forme de nouveaux généraux d'urgence."],
          pitfalls: ["Perte catastrophique de la marine, des colonies et des généraux.", "Sans marine, le Japon est extrêmement vulnérable."] },

        { id: "jp-neutral", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Coup traditionaliste", name: "Restauration des anciennes traditions",
          summary: "Un coup ramène les 'anciennes voies' ; Hirohito écarté, l'empereur Genka monte.",
          overview: "Une voie suit 'les anciennes traditions' après un coup d'État. Hirohito peut soutenir le coup, être assigné à résidence ou assassiné. Son frère Yasuhito devient alors régent (Sesshō) du jeune Naruhito, ou monte lui-même sur le trône comme empereur Genka. Une voie non-alignée qui reste dans la sphère impériale militariste.",
          focus: [
            { name: "Préparer le coup traditionaliste", why: "Rallie les factions attachées aux anciennes voies." },
            { name: "Coup d'État", why: "Hirohito soutient, est assigné à résidence ou assassiné." },
            { name: "Régence ou Empereur Genka", why: "Yasuhito devient régent de Naruhito, ou empereur Genka." },
            { name: "Consolider le régime impérial", why: "Bonus militaires et autoritaires non-alignés." }
          ],
          features: ["Coup interne non-aligné, dans la continuité militariste.", "Sort d'Hirohito variable (soutien / résidence / assassinat).", "Yasuhito régent (Sesshō) ou empereur Genka.", "Conserve la puissance navale impériale."],
          war: [
            { phase: "Années 30", title: "Coup et consolidation", text: "Stabilise le nouveau régime impérial, garde la Chine sous contrôle." },
            { phase: "40s", title: "Empire traditionaliste", text: "Mène ta guerre (Chine puis Pacifique ou Nord) avec ta marine intacte." }
          ],
          tips: ["Tu conserves ta marine : exploite-la.", "Proche du gameplay militariste historique.", "Choisis Frappe au Nord ou au Sud comme en historique."],
          pitfalls: ["Transition du coup à sécuriser.", "Mêmes contraintes de ressources que la voie historique."] }
      ]
    },

    "italie": {
      histName: "Italie fasciste de Mussolini (historique)",
      histFeatures: [
        "Mussolini gagne en pouvoir ; Italo Balbo ou Dino Grandi peut diriger le parti.",
        "Sous-branche fasciste partagée : agence de renseignement + divisions Chemises noires.",
        "Formation de la Grande Italie + revendications en Méditerranée et Afrique.",
        "Mécanique d'Équilibre des pouvoirs (Roi / Parti / Armée)."
      ],
      alt: [
        { id: "it-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "Maison de Savoie", name: "Restauration de la Couronne",
          summary: "By Blood Alone : renverser Mussolini pour rendre le pouvoir à la Maison de Savoie.",
          overview: "By Blood Alone — les sous-branches alternatives renversent Mussolini. La voie monarchiste redonne le pouvoir à la Maison de Savoie. Une Italie non-alignée recentrée autour du Roi, à la diplomatie plus libre que dans l'Axe.",
          focus: [
            { name: "Basculer l'Équilibre des pouvoirs vers le Roi", why: "Affaiblis Mussolini via la mécanique de balance des pouvoirs." },
            { name: "Renverser Mussolini", why: "Sous-branche alternative : écarte le Duce." },
            { name: "Restaurer la Maison de Savoie", why: "Le Roi reprend le pouvoir." },
            { name: "Politique étrangère indépendante", why: "Italie non-alignée, libre de ses alliances." }
          ],
          features: ["Renverse Mussolini (via la mécanique d'Équilibre des pouvoirs).", "Maison de Savoie au pouvoir.", "Italie non-alignée.", "Diplomatie plus libre que dans l'Axe."],
          war: [
            { phase: "Années 30", title: "Transition royale", text: "Bascule la balance des pouvoirs, écarte Mussolini, monte l'industrie/marine." },
            { phase: "40s", title: "Voie indépendante", text: "Reste neutre, rejoins un camp, ou joue la Méditerranée pour toi-même." }
          ],
          tips: ["Maîtrise la mécanique d'Équilibre des pouvoirs.", "Libre de tes alliances : choisis le camp gagnant.", "Investis dans la marine pour peser en Méditerranée."],
          pitfalls: ["Transition à sécuriser.", "Sans l'Axe, plus isolé au départ."] },

        { id: "it-com", ideology: "communism", ideologyLabel: "Communiste", sub: "via guerre civile (NBoP)", name: "Italie communiste",
          summary: "Via la guerre civile de l'Équilibre des pouvoirs, choisir le camp communiste.",
          overview: "Si l'Italie entre en guerre civile via la mécanique d'Équilibre des pouvoirs nationale (National Balance of Power), elle peut choisir le camp opposant et devenir communiste. Une Italie socialiste méditerranéenne.",
          focus: [
            { name: "Déséquilibrer les pouvoirs (vers la crise)", why: "Pousse la mécanique vers la guerre civile." },
            { name: "Guerre civile — camp communiste", why: "Choisis la révolution socialiste." },
            { name: "Consolider le régime", why: "Stabilise l'Italie communiste." },
            { name: "Komintern OU faction indépendante", why: "Allie l'URSS ou crée ta faction." }
          ],
          features: ["Déclenchée par la guerre civile de la mécanique d'Équilibre des pouvoirs.", "Camp communiste.", "Rejoindre le Komintern ou faction indépendante.", "Italie socialiste méditerranéenne."],
          war: [
            { phase: "Années 30", title: "Révolution", text: "Provoque puis remporte la guerre civile, reconstruis." },
            { phase: "40s", title: "Méditerranée rouge", text: "Avec/sans l'URSS, défie l'Axe et les Alliés." }
          ],
          tips: ["Maîtrise l'Équilibre des pouvoirs pour déclencher la bonne guerre civile.", "Monte l'industrie italienne faible avant d'agir.", "Marine + couverture aérienne pour la Méditerranée."],
          pitfalls: ["Industrie faible : rattrape avant d'agir.", "Guerre civile à remporter."] },

        { id: "it-demo", ideology: "democracy", ideologyLabel: "Démocratique", sub: "via guerre civile (NBoP)", name: "République italienne",
          summary: "Via la guerre civile, basculer démocratique et rejoindre les Alliés.",
          overview: "Via la même mécanique d'Équilibre des pouvoirs et sa guerre civile, l'Italie peut basculer démocratique et rejoindre les Alliés ou former sa propre faction démocratique européenne.",
          focus: [
            { name: "Déséquilibrer les pouvoirs (vers la crise)", why: "Pousse la mécanique vers la guerre civile." },
            { name: "Guerre civile — camp démocratique", why: "Choisis la transition démocratique." },
            { name: "Rejoindre les Alliés OU faction démocratique", why: "Choisis ton camp occidental." },
            { name: "Stabilisation démocratique", why: "Bonus de stabilité." }
          ],
          features: ["Via guerre civile de l'Équilibre des pouvoirs.", "Rejoindre les Alliés ou faction démocratique.", "Italie libérée du fascisme, alignée à l'Ouest.", "Profil défensif/diplomatique."],
          war: [
            { phase: "Années 30", title: "Transition", text: "Provoque la guerre civile, choisis le camp démocrate, stabilise." },
            { phase: "40s", title: "Aux côtés des Alliés", text: "Contribue à l'effort allié en Méditerranée contre l'Axe." }
          ],
          tips: ["Allie-toi aux démocraties pour compenser ta faiblesse.", "Monte l'industrie d'abord.", "La Méditerranée reste ton théâtre clé."],
          pitfalls: ["Italie isolée si tu tardes à rejoindre une faction.", "Industrie faible à gérer."] }
      ]
    },

    "france": {
      histName: "IIIe République (historique)",
      histFeatures: [
        "Résorber le 'Gouvernement désuni' (stabilité / PP).",
        "Fortifier les Ardennes et la frontière belge (pas seulement la Maginot).",
        "Réserve blindée mobile pour colmater les percées.",
        "Tenir 1940 jusqu'à l'épuisement allemand."
      ],
      alt: [
        { id: "fr-com", ideology: "communism", ideologyLabel: "Communiste", sub: "Front populaire", name: "France communiste",
          summary: "Branche industrielle gauche → guerre civile → coalition antifasciste, Komintern.",
          overview: "La branche industrielle de gauche ajoute des usines, supprime totalement l'Économie inefficace et mène à la sous-voie communiste. 'Réconciliation' donne stabilité et PP et mène à la coalition antifasciste (alliances communistes/démocratiques balkaniques). 'Révolution jusqu'au bout' donne du war support et une guerre civile, puis 'Loyauté à la cause' donne des buts de guerre contre le Royaume-Uni, l'Espagne, l'Allemagne et l'Italie. 'Loyauté à Moscou' permet de rejoindre le Komintern.",
          focus: [
            { name: "Branche industrielle de gauche", why: "Ajoute des usines et supprime l'Économie inefficace ; ouvre la voie communiste." },
            { name: "Réconciliation", why: "Stabilité + PP, puis coalition antifasciste balkanique." },
            { name: "Révolution jusqu'au bout", why: "War support + guerre civile." },
            { name: "Loyauté à la cause", why: "Buts de guerre vs UK, Espagne, Allemagne, Italie." },
            { name: "Loyauté à Moscou", why: "Rejoindre le Komintern." }
          ],
          features: ["Branche industrielle gauche : usines + supprime l'Économie inefficace.", "Passe par une guerre civile ('Révolution jusqu'au bout').", "Coalition antifasciste balkanique ; Komintern possible.", "Buts de guerre offensifs (UK, Espagne, Allemagne, Italie)."],
          war: [
            { phase: "1936-38", title: "Radicalisation", text: "Monte l'industrie de gauche, stabilise (Réconciliation), gère la guerre civile." },
            { phase: "1939+", title: "Croisade antifasciste", text: "Avec tes alliés/le Komintern, frappe l'Italie, l'Espagne, puis l'Allemagne." }
          ],
          tips: ["Stabilise via 'Réconciliation' avant de te lancer.", "Allie-toi aux Balkans / au Komintern.", "Gère la guerre civile sans saborder ton industrie."],
          pitfalls: ["Guerre civile au pire moment (menace allemande proche).", "Buts de guerre tous azimuts : ne combats pas tout le monde à la fois."] },

        { id: "fr-fascist", ideology: "fascism", ideologyLabel: "Fasciste", sub: "La Résistance", name: "France autoritaire",
          summary: "Branche industrielle droite → sous-branche fasciste (version La Résistance).",
          overview: "La branche industrielle de droite développe la vitesse de construction, manipule la popularité des partis et mène aux sous-branches fasciste et monarchiste. Avec La Résistance (tes DLC), la France dispose d'une structure de voie fasciste spécifique (différente de l'ancienne du jeu de base). Régime autoritaire réarmant librement.",
          focus: [
            { name: "Branche industrielle de droite", why: "Construction + manipulation de la popularité ; ouvre fasciste/monarchiste." },
            { name: "Monter le mouvement autoritaire", why: "Soutien et stabilité du régime fasciste." },
            { name: "Bascule fasciste (La Résistance)", why: "La France devient autoritaire (structure La Résistance)." },
            { name: "Réarmement agressif", why: "Mobilisation et politique étrangère offensive." }
          ],
          features: ["Branche industrielle droite (construction + popularité).", "Structure de voie fasciste propre à La Résistance.", "Régime autoritaire militarisé.", "Réarmement libre ; Axe ou voie indépendante."],
          war: [
            { phase: "1936-38", title: "Réarmement autoritaire", text: "Stabilise le régime, réarme vite, fortifie quand même les Ardennes." },
            { phase: "1939+", title: "Politique de puissance", text: "Revanche contre l'Allemagne, ou alignement et expansion." }
          ],
          tips: ["Profite de la branche construction pour fortifier ET industrialiser.", "Décide tôt : anti-Allemagne ou pro-Axe.", "Garde une réserve blindée quelle que soit ta voie."],
          pitfalls: ["Bascule politique à sécuriser.", "Ne néglige pas la défense des Ardennes."] },

        { id: "fr-monarchie", ideology: "neutral", ideologyLabel: "Non-aligné", sub: "La Résistance", name: "Restauration monarchique",
          summary: "Sous-branche monarchiste ajoutée par La Résistance ; France non-alignée.",
          overview: "La Résistance ajoute une sous-branche monarchiste (côté droit de la branche industrielle). Tu restaures une monarchie en France : une nation non-alignée, recentrée sur la stabilité interne et une politique étrangère indépendante.",
          focus: [
            { name: "Branche industrielle de droite", why: "Bonus de construction ; ouvre la sous-voie monarchiste." },
            { name: "Mouvement de restauration", why: "Monte le soutien monarchiste." },
            { name: "Restaurer la monarchie", why: "Couronne un souverain (sous-branche La Résistance)." },
            { name: "Stabilité nationale", why: "Consolide le régime, politique étrangère indépendante." }
          ],
          features: ["Sous-branche monarchiste ajoutée par La Résistance.", "France non-alignée.", "Bonus de construction (branche de droite).", "Diplomatie indépendante."],
          war: [
            { phase: "1936-38", title: "Restauration", text: "Stabilise, restaure la monarchie, fortifie les Ardennes." },
            { phase: "1939+", title: "Voie indépendante", text: "Défends-toi de l'Allemagne ou joue ta propre carte diplomatique." }
          ],
          tips: ["Exploite la branche construction pour fortifier vite.", "Reste flexible sur tes alliances.", "Garde la priorité défensive face à l'Allemagne."],
          pitfalls: ["Bascule politique à sécuriser.", "Isolement diplomatique si tu quittes les Alliés."] }
      ]
    }
  },

  /* ===================== DONNÉES POUR LES OUTILS INTERACTIFS =====================
     Valeurs INDICATIVES (base, sans doctrine / techno / upgrades) — pour comparer
     des compositions, pas pour reproduire les chiffres exacts in-game. */
  toolData: {
    // Bataillons de ligne (occupent de la largeur de combat)
    line: [
      { id: "inf",   name: "Infanterie",      w: 2, hp: 25, org: 60, sa: 6,  ha: 0.5, def: 16, bt: 3,  armor: 0,   pierce: 4,  spd: 4,  sup: 0.30 },
      { id: "art",   name: "Artillerie",      w: 3, hp: 5,  org: 10, sa: 25, ha: 2,   def: 12, bt: 4,  armor: 0,   pierce: 6,  spd: 4,  sup: 0.60 },
      { id: "mtn",   name: "Montagnards",     w: 2, hp: 25, org: 60, sa: 7,  ha: 0.5, def: 18, bt: 4,  armor: 0,   pierce: 4,  spd: 4,  sup: 0.30 },
      { id: "mar",   name: "Marines",         w: 2, hp: 25, org: 60, sa: 7,  ha: 0.5, def: 17, bt: 4,  armor: 0,   pierce: 4,  spd: 4,  sup: 0.30 },
      { id: "para",  name: "Parachutistes",   w: 2, hp: 24, org: 60, sa: 6,  ha: 0.5, def: 15, bt: 3,  armor: 0,   pierce: 4,  spd: 4,  sup: 0.30 },
      { id: "cav",   name: "Cavalerie",       w: 2, hp: 26, org: 60, sa: 6,  ha: 0.5, def: 16, bt: 3,  armor: 0,   pierce: 4,  spd: 6,  sup: 0.40 },
      { id: "mot",   name: "Motorisé",        w: 2, hp: 25, org: 60, sa: 7,  ha: 0.5, def: 16, bt: 4,  armor: 0,   pierce: 4,  spd: 12, sup: 0.50 },
      { id: "mech",  name: "Mécanisé",        w: 2, hp: 30, org: 50, sa: 10, ha: 4,   def: 20, bt: 8,  armor: 10,  pierce: 10, spd: 8,  sup: 0.80 },
      { id: "ltank", name: "Char léger",      w: 2, hp: 8,  org: 10, sa: 12, ha: 8,   def: 12, bt: 30, armor: 30,  pierce: 18, spd: 8,  sup: 0.60 },
      { id: "mtank", name: "Char moyen",      w: 2, hp: 12, org: 10, sa: 18, ha: 22,  def: 18, bt: 50, armor: 70,  pierce: 40, spd: 6,  sup: 0.90 },
      { id: "htank", name: "Char lourd",      w: 2, hp: 16, org: 10, sa: 20, ha: 30,  def: 22, bt: 40, armor: 110, pierce: 70, spd: 4,  sup: 1.20 },
      { id: "spg",   name: "Artillerie auto.",w: 2, hp: 10, org: 10, sa: 30, ha: 4,   def: 14, bt: 14, armor: 40,  pierce: 8,  spd: 6,  sup: 0.90 },
      { id: "td",    name: "Chasseur de chars",w:2, hp: 10, org: 10, sa: 6,  ha: 28,  def: 12, bt: 16, armor: 50,  pierce: 90, spd: 6,  sup: 0.90 }
    ],
    // Compagnies de soutien (largeur 0)
    support: [
      { id: "eng",   name: "Génie",               sa: 4, ha: 0, def: 15, bt: 10, pierce: 0,  note: "Bonus de défense, de fort et de franchissement de rivière." },
      { id: "artsup",name: "Artillerie de soutien",sa: 18, ha: 1, def: 6,  bt: 2,  pierce: 6,  note: "Gros boost d'attaque douce pour peu de largeur." },
      { id: "at",    name: "Antichar",            sa: 0, ha: 18, def: 4,  bt: 0,  pierce: 60, note: "Donne du perçage : rend la division dangereuse face aux blindés." },
      { id: "aa",    name: "DCA",                 sa: 3, ha: 6, def: 2,  bt: 0,  pierce: 10, note: "Anti-aérien + un peu d'attaque dure." },
      { id: "recon", name: "Reconnaissance",      sa: 1, ha: 0, def: 1,  bt: 1,  pierce: 0,  note: "Vitesse, initiative et tactiques de combat." },
      { id: "log",   name: "Logistique",          sa: 0, ha: 0, def: 0,  bt: 0,  pierce: 0,  note: "Réduit fortement la consommation de ravitaillement." },
      { id: "flame", name: "Char lance-flammes",  sa: 6, ha: 2, def: 2,  bt: 8,  pierce: 0,  note: "Bonus d'attaque selon le terrain (forêt, ville, etc.)." },
      { id: "maint", name: "Atelier de réparation",sa: 0, ha: 0, def: 0,  bt: 0,  pierce: 0,  note: "Réduit les pertes d'équipement et répare les blindés." }
    ],
    // Largeur de combat par terrain (frontage de base — valeurs indicatives 1.11+)
    terrain: [
      { name: "Plaines",    base: 75, ideal: "20 / 40", note: "Terrain ouvert, frontage élevé." },
      { name: "Forêt",      base: 60, ideal: "18 / 36", note: "Frontage réduit ; bon pour la défense." },
      { name: "Collines",   base: 60, ideal: "18 / 36", note: "Frontage réduit ; avantage au défenseur." },
      { name: "Montagnes",  base: 50, ideal: "25",      note: "Très étroit : montagnards 25w idéaux." },
      { name: "Marais",     base: 50, ideal: "25",      note: "Très étroit et pénalisant à l'attaque." },
      { name: "Désert",     base: 75, ideal: "20 / 40", note: "Ouvert comme les plaines ; attention au ravitaillement." },
      { name: "Ville",      base: 96, ideal: "Inf. large", note: "Frontage élevé ; l'infanterie défensive y est reine." },
      { name: "Fleuve (traversée)", base: 0, ideal: "—", note: "Gros malus d'attaque : prends du Génie." }
    ]
  },

  /* ===================================================================
     BIBLIOTHÈQUE DE TEMPLATES — catalogue parcourable de compositions
     méta (copier-coller en jeu). roles servent au filtre.
     =================================================================== */
  templateRoles: [
    { id: "all",   label: "Tous" },
    { id: "inf",   label: "Infanterie" },
    { id: "spec",  label: "Spécialistes" },
    { id: "mobile",label: "Mobile" },
    { id: "tank",  label: "Blindés" },
    { id: "elite", label: "Élite" }
  ],

  templateLibrary: [
    {
      id: "inf-def-20", name: "Infanterie défensive 20w", role: "inf", roleLabel: "Infanterie",
      era: "Tout", width: "20",
      line: ["9× Infanterie", "1× Artillerie"],
      support: ["Génie", "Artillerie de soutien", "Antichar", "Reconnaissance"],
      use: "Tenir un front et saigner l'attaquant. Le mur à spammer par dizaines.",
      tags: ["Défense ★★★", "Coût faible", "Org élevée"],
      pros: ["Très bon marché à produire et à entretenir.", "Le bataillon d'antichar la rend dangereuse contre les blindés."],
      cons: ["Faible capacité offensive.", "Lente : ne convient pas à la percée."],
      nations: "Universel — surtout URSS, Chine, défenseurs.",
      note: "Largeur 20 idéale sur la plupart des terrains. Passe à 9-1 si tu manques d'usines d'artillerie."
    },
    {
      id: "inf-atk-20", name: "Infanterie offensive 20w", role: "inf", roleLabel: "Infanterie",
      era: "Tout", width: "20",
      line: ["7× Infanterie", "2× Artillerie"],
      support: ["Génie", "Artillerie de soutien", "DCA", "Reconnaissance"],
      use: "Avancer face à l'IA quand tu n'as pas (encore) de blindés. Polyvalente.",
      tags: ["Attaque douce ↑", "Polyvalente", "Coût moyen"],
      pros: ["Bonne attaque douce grâce à l'artillerie.", "Reste correcte en défense."],
      cons: ["Plus chère que la 9-1.", "Consommation de ravitaillement plus élevée."],
      nations: "Allemagne, USA, Royaume-Uni en début de guerre.",
      note: "Le compromis attaque/défense le plus utilisé. Ajoute la DCA contre l'aviation ennemie."
    },
    {
      id: "inf-pure-18", name: "Infanterie pure économique 18w", role: "inf", roleLabel: "Infanterie",
      era: "Début", width: "18",
      line: ["9× Infanterie"],
      support: ["Génie", "Reconnaissance"],
      use: "Couvrir un maximum de front avec un minimum d'usines, très tôt.",
      tags: ["Le moins cher", "Manpower friendly"],
      pros: ["Aucune artillerie : production minimale.", "Idéale pour les mineures pauvres."],
      cons: ["Faible puissance brute.", "À renforcer dès que possible."],
      nations: "Mineures, démarrages pauvres, fronts secondaires.",
      note: "Sert de remplissage. Convertis-la vers la 7-2 quand ton industrie suit."
    },
    {
      id: "garrison", name: "Garnison d'occupation", role: "inf", roleLabel: "Infanterie",
      era: "Tout", width: "10",
      line: ["5× Cavalerie"],
      support: ["Police militaire"],
      use: "Réprimer la résistance dans les territoires occupés (pas pour le front).",
      tags: ["Suppression ↑", "Très bon marché"],
      pros: ["Couvre beaucoup de provinces pour peu de manpower.", "La cavalerie occupe plus de cases."],
      cons: ["Inutile au combat de ligne.", "À garder loin du front."],
      nations: "Tout occupant (Allemagne, Japon).",
      note: "Utilise de l'équipement obsolète pour l'équiper à moindre coût."
    },
    {
      id: "mtn-25", name: "Montagnards 25w", role: "spec", roleLabel: "Spécialiste",
      era: "Tout", width: "25",
      line: ["11× Montagnards", "1× Artillerie"],
      support: ["Génie", "Artillerie de soutien", "Reconnaissance"],
      use: "Dominer montagnes, collines et marais — terrains à faible largeur.",
      tags: ["Terrain difficile ★★★", "Largeur 25"],
      pros: ["Énormes bonus en montagne/collines.", "Excellents en défense alpine."],
      cons: ["Coûteux en XP d'armée.", "Moins efficaces en plaine."],
      nations: "Italie, Suisse, Roumanie, Yougoslavie, alpins.",
      note: "Largeur 25 parfaite pour le frontage étroit des montagnes."
    },
    {
      id: "marines-20", name: "Marines (débarquement) 20w", role: "spec", roleLabel: "Spécialiste",
      era: "Milieu", width: "20",
      line: ["7× Marines", "2× Artillerie"],
      support: ["Génie", "Artillerie de soutien", "Reconnaissance"],
      use: "Spearhead d'invasion navale : prendre et tenir une tête de pont.",
      tags: ["Débarquement ★★★", "Traversée de fleuve"],
      pros: ["Bonus d'attaque amphibie et de franchissement.", "Tiennent le port le temps des renforts."],
      cons: ["Ne pas en faire ton armée principale (coût).", "Limités sans supériorité navale/aérienne."],
      nations: "USA, Japon, Royaume-Uni.",
      note: "Le Génie renforce encore le débarquement et la traversée de rivière."
    },
    {
      id: "para", name: "Parachutistes 10-20w", role: "spec", roleLabel: "Spécialiste",
      era: "Milieu", width: "10-20",
      line: ["10× Parachutistes"],
      support: ["Génie", "Artillerie de soutien", "Reconnaissance"],
      use: "Sauter sur les ports/aérodromes/usines derrière les lignes.",
      tags: ["Aéroporté", "Coup de main"],
      pros: ["Capture des points stratégiques sans front.", "Crée la panique sur les arrières."],
      cons: ["Très fragiles, faible org.", "Demandent avions de transport + supériorité aérienne."],
      nations: "Allemagne, USA, URSS.",
      note: "Outil de niche : à coupler avec une percée pour faire la jonction vite."
    },
    {
      id: "mot-mech", name: "Motorisé / Mécanisé 35w", role: "mobile", roleLabel: "Mobile",
      era: "Milieu", width: "35",
      line: ["6× Motorisé", "4× Char moyen"],
      support: ["Reconnaissance", "Logistique", "Génie"],
      use: "Refermer les poches et exploiter les percées (plus rapide que les Panzers).",
      tags: ["Vitesse ★★★", "Exploitation"],
      pros: ["Rapide : ferme les chaudrons (Kessel).", "Bon ratio mobilité/puissance."],
      cons: ["Org/blindage moindres qu'un vrai Panzer.", "Gourmande en ravitaillement."],
      nations: "Allemagne, URSS, USA.",
      note: "Calque la vitesse des chars sur le motorisé (8 km/h) pour rester groupé."
    },
    {
      id: "cav-recon", name: "Cavalerie de reconnaissance", role: "mobile", roleLabel: "Mobile",
      era: "Début", width: "20",
      line: ["10× Cavalerie"],
      support: ["Reconnaissance", "Génie"],
      use: "Couvrir un large front mobile tôt, ou exploiter les trous avant les blindés.",
      tags: ["Rapide", "Bon marché"],
      pros: ["Plus rapide que l'infanterie sans coût motorisé.", "Bonne couverture de terrain."],
      cons: ["Faible en combat frontal.", "Vulnérable aux blindés."],
      nations: "Mineures, URSS début, Chine.",
      note: "Sert surtout en garnison ou en exploitation légère."
    },
    {
      id: "mtank-break", name: "Char moyen — percée 36-40w", role: "tank", roleLabel: "Blindés",
      era: "Milieu", width: "36-40",
      line: ["13× Char moyen", "6× Mécanisé"],
      support: ["Génie d'assaut", "Char lance-flammes", "DCA", "Logistique", "Recon blindée"],
      use: "L'outil d'encerclement principal : percer puis refermer la poche.",
      tags: ["Percée ★★★", "Encerclement"],
      pros: ["Énorme percée et attaque.", "Blindage qui résiste à l'IA."],
      cons: ["Coûteuse (usines + chrome).", "Gourmande en ravitaillement."],
      nations: "Allemagne, URSS (T-34), USA.",
      note: "Garde l'org > 30 (d'où le mécanisé). Ajoute 1 chasseur de chars si l'ennemi a beaucoup de blindés."
    },
    {
      id: "ltank-early", name: "Char léger — encerclement précoce", role: "tank", roleLabel: "Blindés",
      era: "Début", width: "20-30",
      line: ["8× Char léger", "4× Motorisé"],
      support: ["Reconnaissance", "Logistique", "Génie"],
      use: "Percer une IA mal préparée dès 1936-38 à bas coût.",
      tags: ["Précoce", "Bon marché"],
      pros: ["Disponible très tôt.", "Suffit largement contre l'IA early."],
      cons: ["Obsolète en milieu de partie.", "Faible face à de l'antichar."],
      nations: "Allemagne, Italie, Japon, mineures agressives.",
      note: "Transition à abandonner pour des chars moyens dès que possible."
    },
    {
      id: "htank-wall", name: "Char lourd — bouchon défensif 30w", role: "tank", roleLabel: "Blindés",
      era: "Milieu", width: "30",
      line: ["6× Char lourd", "4× Mécanisé", "2× Char lourd artillerie"],
      support: ["Génie", "DCA", "Logistique"],
      use: "Bloquer net un axe : armure trop haute pour que l'IA perce.",
      tags: ["Armure ★★★", "Imprenable vs IA"],
      pros: ["L'IA ne perce pas l'armure → pertes nulles.", "Excellent sur points faibles."],
      cons: ["Lente et chère.", "Peu d'exploitation offensive."],
      nations: "URSS (KV), Allemagne (Tiger), défenseurs.",
      note: "Place-les sur les goulets : elles tiennent à un contre plusieurs."
    },
    {
      id: "td-mix", name: "Chasseur de chars (anti-blindé)", role: "tank", roleLabel: "Blindés",
      era: "Milieu", width: "30-40",
      line: ["10× Char moyen", "4× Chasseur de chars moyen", "4× Mécanisé"],
      support: ["Génie d'assaut", "DCA", "Logistique", "Recon blindée"],
      use: "Contrer une armée blindée ennemie (multijoueur ou IA blindée).",
      tags: ["Perçage ★★★", "Anti-tank"],
      pros: ["Perçage très élevé : détruit les blindés adverses.", "Conserve une bonne attaque."],
      cons: ["Spécialisée : moins efficace vs infanterie.", "Coûteuse."],
      nations: "Allemagne, URSS, joueurs PvP.",
      note: "Le ratio chasseurs/chars dépend du blindage ennemi attendu."
    },
    {
      id: "space-marines", name: "« Space marines » 40w (élite)", role: "elite", roleLabel: "Élite",
      era: "Fin", width: "40",
      line: ["12× Char moyen", "6× Mécanisé", "2× Char moyen artillerie auto."],
      support: ["Génie d'assaut", "Char lance-flammes", "DCA", "Maintenance", "Recon blindée"],
      use: "Division de choc surpuissante quand l'industrie suit : perce tout.",
      tags: ["Surpuissant", "Coût ★★★"],
      pros: ["Domine en attaque comme en défense.", "Org/blindage/percée au sommet."],
      cons: ["Très chère : peu d'exemplaires.", "Logistique exigeante."],
      nations: "Allemagne/URSS/USA en fin de partie, joueurs avancés.",
      note: "À réserver à quelques divisions sous tes meilleurs généraux."
    }
  ]
};
