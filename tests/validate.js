'use strict';
/* Tests de validation des données du guide HOI4.
   Charge assets/data.js (via un shim window) et vérifie la cohérence
   de toutes les structures + l'existence des fichiers HTML référencés.
   Lancé par `npm test` et par la CI GitHub Actions. */

const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
global.window = {};
require(path.join(ROOT, 'assets', 'data.js'));
const D = global.window.HOI4;

const errors = [];
const err = (m) => errors.push(m);
const assert = (cond, m) => { if (!cond) err(m); };
const IDEO = ['fascism', 'communism', 'democracy', 'neutral'];

if (!D) { console.error('❌ window.HOI4 introuvable après chargement de data.js'); process.exit(1); }

assert(D.meta && D.meta.patch, 'meta.patch manquant');

function checkCountry(key, c, label) {
  const req = ['name', 'file', 'flag', 'ideology', 'ideologyLabel', 'leader', 'difficulty',
    'accent', 'tagline', 'overview', 'strengths', 'weaknesses', 'start', 'focus',
    'research', 'construction', 'templates', 'doctrines', 'war', 'tips', 'pitfalls'];
  req.forEach((f) => assert(c && c[f] !== undefined, `${label} [${key}] : champ manquant "${f}"`));
  if (!c) return;
  assert(IDEO.indexOf(c.ideology) >= 0, `${label} [${key}] : ideology invalide "${c.ideology}"`);
  assert(typeof c.difficulty === 'number' && c.difficulty >= 1 && c.difficulty <= 5,
    `${label} [${key}] : difficulty hors 1-5`);
  ['strengths', 'weaknesses', 'start', 'focus', 'research', 'construction', 'templates', 'war', 'tips', 'pitfalls']
    .forEach((a) => assert(Array.isArray(c[a]) && c[a].length > 0, `${label} [${key}] : "${a}" doit être un tableau non vide`));
  (c.focus || []).forEach((f, i) => assert(f.name && f.why, `${label} [${key}] focus[${i}] : name/why manquant`));
  (c.templates || []).forEach((t, i) => assert(t.name && t.width && Array.isArray(t.line), `${label} [${key}] templates[${i}] invalide`));
  assert(c.doctrines && c.doctrines.land && c.doctrines.air && c.doctrines.navy, `${label} [${key}] : doctrines incomplètes`);
}

assert(Array.isArray(D.order) && D.order.length === 7, 'order doit contenir 7 pays');
assert(Array.isArray(D.orderR56) && D.orderR56.length === 7, 'orderR56 doit contenir 7 pays');

(D.order || []).forEach((k) => { assert(D.countries[k], `countries["${k}"] manquant (référencé dans order)`); checkCountry(k, D.countries[k], 'Vanilla'); });
(D.orderR56 || []).forEach((k) => { assert(D.countriesR56[k], `countriesR56["${k}"] manquant`); checkCountry(k, D.countriesR56[k], 'R56'); });

function checkPaths(obj, countriesObj, label) {
  Object.keys(obj || {}).forEach((k) => {
    const p = obj[k];
    assert(countriesObj[k], `${label} : pays inconnu "${k}"`);
    assert(p.histName, `${label} [${k}] : histName manquant`);
    assert(Array.isArray(p.histFeatures), `${label} [${k}] : histFeatures doit être un tableau`);
    assert(Array.isArray(p.alt), `${label} [${k}] : alt doit être un tableau`);
    const ids = {};
    (p.alt || []).forEach((a, i) => {
      ['id', 'ideology', 'ideologyLabel', 'name', 'summary', 'overview', 'focus', 'features', 'war', 'tips', 'pitfalls']
        .forEach((f) => assert(a[f] !== undefined, `${label} [${k}] alt[${i}] : champ "${f}" manquant`));
      assert(IDEO.indexOf(a.ideology) >= 0, `${label} [${k}] alt[${i}] : ideology invalide "${a.ideology}"`);
      assert(!ids[a.id], `${label} [${k}] : id de voie dupliqué "${a.id}"`);
      ids[a.id] = 1;
      assert(Array.isArray(a.focus) && a.focus.length > 0, `${label} [${k}] alt "${a.id}" : focus vide`);
    });
  });
}
checkPaths(D.vanillaPaths, D.countries, 'vanillaPaths');
checkPaths(D.r56Paths, D.countriesR56, 'r56Paths');

assert(D.generalOrder && D.generalOrder.vanilla && D.generalOrder.r56, 'generalOrder incomplet');
['vanilla', 'r56'].forEach((m) => (D.generalOrder[m] || []).forEach((k) =>
  assert(D.general[k], `generalOrder.${m} référence un guide inconnu "${k}"`)));
Object.keys(D.general || {}).forEach((k) => {
  const g = D.general[k];
  assert(g.title && g.file && g.icon && g.intro && Array.isArray(g.sections), `general["${k}"] incomplet`);
  (g.sections || []).forEach((s, i) => assert(s.h, `general["${k}"] section[${i}] : "h" manquant`));
});

assert(D.toolData && Array.isArray(D.toolData.line) && D.toolData.line.length > 0, 'toolData.line manquant/vide');
assert(D.toolData && Array.isArray(D.toolData.support) && D.toolData.support.length > 0, 'toolData.support manquant/vide');
assert(D.toolData && Array.isArray(D.toolData.terrain) && D.toolData.terrain.length > 0, 'toolData.terrain manquant/vide');
((D.toolData || {}).line || []).forEach((b, i) => assert(b.id && b.name && typeof b.w === 'number', `toolData.line[${i}] invalide`));

// Designer de char
const tank = (D.toolData || {}).tank;
assert(tank, 'toolData.tank manquant');
if (tank) {
  ['chassis', 'gun', 'armorMod', 'engine', 'suspension', 'special'].forEach((cat) => {
    assert(Array.isArray(tank[cat]) && tank[cat].length > 0, `toolData.tank.${cat} manquant/vide`);
    (tank[cat] || []).forEach((m, i) => assert(m.id && m.name, `toolData.tank.${cat}[${i}] : id/name manquant`));
  });
  (tank.chassis || []).forEach((c, i) => assert(typeof c.slots === 'number' && c.slots >= 1, `toolData.tank.chassis[${i}] : slots invalide`));
  const ids = {};
  ['chassis', 'gun', 'armorMod', 'engine', 'suspension', 'special'].forEach((cat) => {
    ids[cat] = {};
    (tank[cat] || []).forEach((m) => { assert(!ids[cat][m.id], `toolData.tank.${cat} : id dupliqué "${m.id}"`); ids[cat][m.id] = 1; });
  });
  assert(tank.presets && Object.keys(tank.presets).length > 0, 'toolData.tank.presets manquant/vide');
  Object.keys(tank.presets || {}).forEach((k) => {
    const p = tank.presets[k];
    assert(p.label, `tank.presets[${k}] : label manquant`);
    ['chassis', 'gun', 'armorMod', 'engine', 'suspension'].forEach((cat) =>
      assert(ids[cat][p[cat]], `tank.presets[${k}] : ${cat} inconnu "${p[cat]}"`));
    assert(Array.isArray(p.special), `tank.presets[${k}] : special doit être un tableau`);
    (p.special || []).forEach((s) => assert(ids.special[s], `tank.presets[${k}] : module spécial inconnu "${s}"`));
  });
}

const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
(D.order || []).forEach((k) => assert(exists('pays/' + D.countries[k].file), `Fichier manquant : pays/${D.countries[k].file}`));
(D.orderR56 || []).forEach((k) => assert(exists('pays-r56/' + D.countriesR56[k].file), `Fichier manquant : pays-r56/${D.countriesR56[k].file}`));
Object.keys(D.general || {}).forEach((k) => assert(exists('general/' + D.general[k].file), `Fichier manquant : general/${D.general[k].file}`));
assert(exists('outils/index.html'), 'Fichier manquant : outils/index.html');
assert(exists('index.html'), 'Fichier manquant : index.html');

finish();

function finish() {
  if (errors.length) {
    console.error('❌ ' + errors.length + ' erreur(s) de validation :');
    errors.forEach((e) => console.error('  - ' + e));
    process.exit(1);
  }
  console.log('✅ Validation OK — ' + (D.order ? D.order.length : 0) + ' pays vanilla, '
    + (D.orderR56 ? D.orderR56.length : 0) + ' pays R56, voies, guides et outils cohérents.');
}
