/* Planner Force : planification de séances de musculation. Corps 3D et interface d'après « Gym planner » de @jafari.ai. Contenu dans donnees.js et exercices*.js, scène dans corps.js. */
{
const LIEN = 'https://pierreyvesmk-ops.github.io/planner-force/', CLE = 'planner-force-1';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`), cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), rn = Math.round;
const fr = (x, d = 1) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: d }), pl = (n, m) => `${fr(n)} ${m}${n >= 2 ? 's' : ''}`;
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }, plus = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const lundi = s => plus(s, -((dt(s).getDay() + 6) % 7)), jour = (s, o) => dt(s).toLocaleDateString('fr-FR', o), maj = s => s[0].toUpperCase() + s.slice(1);
const nomJour = s => s === today ? 'aujourd’hui' : jour(s, { weekday: 'long', day: 'numeric', month: 'long' });
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/* ---------- état et sauvegarde (sur l'appareil seulement) ---------- */
let D = {}, real = {}, demo = false, today = iso(new Date()), sel = today, view = 'week', mode = 'sem', mois = today.slice(0, 8) + '01', back = 0, gopen = '', focus = null, fk = 0, lift = 'Squat', reps = 5, cheer = '';
let ouvert = -1, par = 's', fiche = '', q = '', fm = -1, fa = '', qr = '', cible = new Set(), pour = new Set(), geste = 'copier', moisF = mois;
/* C : ce qui est commun à tous (athlètes, modèles, exercices créés). D : les données de l'athlète affiché, une clé de stockage par athlète ('' : moi). */
const lireCle = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } }, cleDe = id => id ? CLE + '-' + id : CLE, CCOM = 'planner-force-commun';
let C = {}, realC = {}, exA = {}; const athletes = () => C.athletes ?? [], act = () => C.act ?? '', nomA = (id = act()) => id ? athletes().find(a => a.id === id)?.n ?? '' : 'Moi', prefA = () => athletes().length ? nomA() + ' · ' : '';
const donnees = id => id === act() ? D : demo ? exA[id] ?? {} : lireCle(cleDe(id)), poser = (id, v) => { if (demo) exA[id] = v; else try { v ? localStorage.setItem(cleDe(id), JSON.stringify(v)) : localStorage.removeItem(cleDe(id)); } catch (e) { say('Enregistrement impossible : la mémoire du téléphone est pleine ou bloquée.'); } };
const cfg = () => ({ ...DEF, ...D.goals }), dayOf = i => D['d-' + i] ?? {}, L = () => D.lifts ?? {}, modeles = () => C.modeles ?? [];
let tt, retour = null; const say = (t, f) => { const T = $('#toast'); T.firstElementChild.textContent = t; retour = f ?? null; $('#annuler').hidden = !f; T.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => { T.classList.remove('on'); retour = null; }, f ? 6000 : 3200); };
let att = 0; function rush() { clearTimeout(att); att = 0; try { if (demo) return; localStorage.setItem(cleDe(act()), JSON.stringify(D)); localStorage.setItem(CCOM, JSON.stringify(C)); } catch (e) { say('Enregistrement impossible : la mémoire du téléphone est pleine ou bloquée.'); } }
const note = () => { if (!demo && !att) att = setTimeout(rush, 250); };
function save(id, v) { v === undefined ? delete D[id] : D[id] = v; note(); draw(); }
const put = (o, j = sel) => save('d-' + j, { ...dayOf(j), ...o });
/* fait une action, et propose de l'annuler */
const saveC = (k, v) => { C[k] = v; note(); draw(); };
const avecRetour = (texte, f, autres = []) => { const av = structuredClone(D), ac = structuredClone(C), ao = autres.map(id => [id, structuredClone(donnees(id))]); f(); say(texte, () => { D = av; C = ac; ao.forEach(([id, v]) => poser(id, v)); note(); draw(); }); };
function voir(id) { if (id === act()) return; if (demo) exA[act()] = D; else rush(); C.act = id; D = demo ? exA[id] ?? {} : lireCle(cleDe(id)); look(null); stopRepos(); cheer = ''; retour = null; $('#toast').classList.remove('on'); note(); draw(); }

/* ---------- exercices ---------- */
const MAT = {}; Object.entries(MATERIEL).forEach(([m, l]) => l.forEach(n => MAT[n] = m));
const BASE = [...EXERCICES, ...EXTRAS, ...AJOUTS], perso = () => (C.perso ?? []).map(p => [p.n, p.m, 'Mes exercices', '', '', '', '', 'Autre']);
const tous = () => [...perso(), ...BASE], exo = n => tous().find(e => e[0] === n), mat = e => e[7] ?? MAT[e[0]] ?? 'Poids du corps', matN = n => { const e = exo(n); return e ? mat(e) : 'Autre'; };
const LOURD = ['Barre', 'Haltères', 'Kettlebell', 'Machine', 'Poulie'], lourd = n => LOURD.includes(matN(n));
const FAMS = ['Mes exercices', ...new Set(BASE.map(e => e[2]))];
const texte = new Map(), idx = e => { let t = texte.get(e[0]); if (!t) texte.set(e[0], t = plat([e[0], e[2], e[3], e[5], mat(e), ...e[1].map(m => MU[m])].join(' '))); return t; };
function cherche(t, f = -1, a = '') { const mots = plat(t).split(/\s+/).filter(Boolean), F = FILTRES[f], re = F?.[2] && new RegExp(F[2]);
 return tous().filter(e => mots.every(m => idx(e).includes(m)) && (!a || mat(e) === a) && (!F || (F[1] == null ? re.test(plat(e[2])) : e[1].slice(0, 2).includes(F[1]) && (!re || re.test(plat(e[5] || e[0])))))).sort((a, b) => FAMS.indexOf(a[2]) - FAMS.indexOf(b[2])); }

/* ---------- calculs ---------- */
/* 1RM estimée : moyenne de Brzycki (1993) et Prévost (2013 : Mayhew + Epley). Une seule répétition : mesure directe. */
const rm1 = (w, r) => { if (r <= 1) return w; const brz = w / (1.0278 - .0278 * r), may = w / (.522 + .419 * Math.exp(-.055 * r)), epl = w * (1 + .033 * r); return (brz + (may + epl) / 2) / 2; };
const BARRE = 20, DISQ = [20, 15, 10, 5, 2.5, 1.25], barre = n => matN(n) === 'Barre', mini = n => barre(n) ? BARRE : 0, pas = n => barre(n) ? 2.5 : 1, arr = (w, n) => Math.max(mini(n), rn(w / pas(n)) * pas(n));
const load = w => { let r = (w - BARRE) / 2; const o = []; for (const p of DISQ) while (r >= p - 1e-6) { o.push(p); r -= p; } return o; };
const cur = () => ({ w: BARRE, h: [], ...L()[lift] }), best = n => Math.max(0, ...(L()[n]?.h ?? []).map(h => rm1(h.w, h.r)));
/* cycle : semaines de charge puis une de décharge */
function cycle(jourJ = today) { const c = D.cycle; if (c && c.ratio !== 4) c.ratio = 3; if (!c || jourJ < c.deb) return null; const s = Math.floor((dt(jourJ) - dt(c.deb) + 36e5 * 2) / 6048e5), n = c.ratio + 1; return { ...c, s, n, fini: s >= n, dech: s === c.ratio, nom: BLOCS[c.b][1] }; }
const obDe = d => OBJECTIFS[d.ob] ?? OBJECTIFS.hyp;
/* réglages d'un exercice : ce qui a été choisi, sinon le repère de l'objectif */
function regl(e, d) { const o = obDe(d), ten = TENUES[e.n], h = e.h ?? ten ?? o.h ?? 0, L = lourd(e.n), pc = e.pc ?? (L && !h ? o.pc : 0) ?? 0, rm = best(e.n);
 return { s: e.t, r: e.r ?? (ten ? 1 : o.r), h, pc: e.kg != null ? 0 : pc, rm, kg: e.kg ?? (pc && rm ? arr(rm * pc / 100, e.n) : 0), tp: e.tp ?? (h ? '' : o.tp ?? ''), rp: e.rp ?? o.rep, ri: e.ri ?? (h ? null : o.ri ?? null) }; }
const txR = R => R.h ? (R.r > 1 ? `${R.r} × ${R.h} s` : `${R.h} s`) : String(R.r), txC = R => R.kg ? `${fr(R.kg, 2)} kg` : R.pc ? `${R.pc} %` : '–';
const resume = (e, d) => { const R = regl(e, d); return `${R.s} × ${R.h && R.r > 1 ? `(${txR(R)})` : txR(R)}${R.kg || R.pc ? ` · ${txC(R)}` : ''}`; };
/* durée prévue : tempo (3 s par répétition s'il n'y en a pas) + repos, et 1 min d'installation par exercice */
const duree1 = (e, d) => { const R = regl(e, d), t = R.h || (R.tp ? R.tp.split('-').reduce((a, v) => a + (v === 'X' ? 1 : +v), 0) : 3); return 60 + R.s * (R.r * t + R.rp); };
const duree = d => rn((d.x ?? []).reduce((a, e) => a + duree1(e, d), 0) / 60 / 5) * 5, txD = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60 ? String(m % 60).padStart(2, '0') : ''}`.trim();
/* muscle principal : 1, muscle associé : 1/2 */
const parMuscle = x => { const t = Array(10).fill(0), k = Array(10).fill(0), p = Array(10).fill(0); x.forEach(e => e.m.forEach((m, i) => { const w = i ? .5 : 1; t[m] += e.t * w; k[m] += e.d * w; p[m] = Math.max(p[m], w); })); return { t, k, p }; };
function bilan(d) { const x = d.rest ? [] : d.x ?? [], t = x.reduce((a, e) => a + e.t, 0), k = x.reduce((a, e) => a + e.d, 0), M = parMuscle(x), f = t ? k / t : 0;
 return { t, k, f, fini: !!t && k >= t, M, m: M.t.map((v, i) => v ? (b => b + (1 - b) * M.k[i] / v)(M.p[i] === 1 ? .34 : .14) : 0) }; }
const nomDe = d => d.rest ? 'Repos' : d.x?.length ? d.nom ?? d.pl ?? 'Séance' : '';

/* ---------- dessin ---------- */
function draw() { const d = dayOf(sel), b = bilan(d);
 $$('.view').forEach(v => v.hidden = v.id !== 'v-' + view); $$('#tabs a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 $$('.where').forEach(e => e.textContent = demo ? 'Exemple : rien n’est enregistré.' : 'Enregistré sur cet appareil seulement.');
 if (gopen) drawSheet(d); ({ week: dWeek, train: dTrain, exos: dExos, lift: dLift })[view](d, b); scene(d, b); }
const pills = (l, k, sel) => l.map(([v, t]) => `<button class="pill${v === sel ? ' sel' : ''}" data-${k}="${esc(v)}">${esc(t)}</button>`).join('');
const choixSeance = d => pills(Object.keys(PLANS).map(n => [n, n]), 'p', d.rest || d.nom ? null : d.pl) + modeles().map((m, i) => `<button class="pill mod${d.nom === m.n ? ' sel' : ''}" data-mo="${i}">${esc(m.n)}</button>`).join('') + `<button class="pill${d.rest ? ' sel' : ''}" data-p="Repos">Repos</button>`;

/* ---------- agenda ---------- */
function grille(m, attr, marque) { const deb = lundi(m), mm = m.slice(0, 7); let n = 42; if (plus(deb, 35).slice(0, 7) !== mm) n = 35; if (plus(deb, 28).slice(0, 7) !== mm) n = 28;
 return `<div class="cal">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(c => `<u>${c}</u>`).join('')}${Array.from({ length: n }, (_, i) => { const j = plus(deb, i), d = dayOf(j), b = bilan(d), t = nomDe(d);
  return `<button data-${attr}="${j}" class="${j.slice(0, 7) !== mm ? 'hors' : ''}${j === today ? ' auj' : ''}${marque(j) ? ' sel' : ''}" aria-pressed="${!!marque(j)}" aria-label="${jour(j, { weekday: 'long', day: 'numeric', month: 'long' })}${t ? ' : ' + esc(t) : ''}"><b>${+j.slice(8)}</b><i class="${d.rest ? 'rep' : b.fini ? 'fini' : b.k ? 'cours' : b.t ? 'prevu' : ''}"></i><em>${esc(t)}</em></button>`; }).join('')}</div>`; }
function dWeek(d, b) { const ha = athletes().length ? pills([['', 'Moi'], ...athletes().map(a => [a.id, a.n])], 'at', act()) + '<button class="pill" data-eq="1">Équipe</button>' : '<button class="pill" data-eq="1">+ Suivre des athlètes</button>'; if ($('#aths').dataset.k !== ha) { $('#aths').dataset.k = ha; $('#aths').innerHTML = ha; $('#aths .sel')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
 const lun = lundi(sel), J = Array.from({ length: 7 }, (_, i) => plus(lun, i)), S = J.map(j => [dayOf(j), bilan(dayOf(j))]), fin = plus(lun, 6), enMois = mode === 'mois';
 $('#wtitle').innerHTML = enMois ? maj(jour(mois, { month: 'long', year: 'numeric' })) : lun === lundi(today) ? 'Cette semaine' : `${+lun.slice(8)}${lun.slice(0, 7) === fin.slice(0, 7) ? '' : ' ' + jour(lun, { month: 'short' })} – ${jour(fin, { day: 'numeric', month: 'short' })}`;
 const pr = S.filter(([, b]) => b.t), fi = pr.filter(([, b]) => b.fini); $('#wsubt').textContent = !pr.length ? 'Touche un jour, puis choisis une séance.' : `${pl(pr.length, 'séance')} dans la semaine, ${fi.length} ${fi.length > 1 ? 'faites' : 'faite'}.`;
 $('#wauj').hidden = enMois ? mois.slice(0, 7) === today.slice(0, 7) && sel === today : sel === today; $$('#wmode .pill').forEach(e => e.classList.toggle('sel', e.dataset.m === mode)); $('#v-week .stage').hidden = enMois; $('#mois').hidden = !enMois; if (enMois) $('#mois').innerHTML = grille(mois, 'j', j => j === sel);
 const x = d.x ?? [], c = cycle(sel);
 $('#jourc').innerHTML = `<header><h2>${maj(nomJour(sel))}</h2><span>${d.rest ? '' : b.t ? `${b.k} / ${b.t} séries` : ''}</span></header>` + (d.rest ? '<p>Jour de repos.</p>' : b.t ? `<p class="titre"><b>${esc(nomDe(d))}</b> · ${obDe(d).n} · environ ${txD(duree(d))}</p><ul class="res">${x.map(e => `<li class="${e.d >= e.t ? 'ok' : ''}"><span>${esc(e.n)}</span><em>${resume(e, d)}</em></li>`).join('')}</ul>` : `<p class="note">Rien de prévu. Choisis une séance toute prête${modeles().length ? ', un de tes modèles' : ''}, ou compose la tienne.</p><div class="row choix" style="margin:12px 0">${choixSeance(d)}</div>`)
 + (c && !c.fini && b.t ? `<p class="note cyc">${c.nom}, semaine ${c.s + 1} sur ${c.n}${c.dech ? ' : décharge' : ''}.</p>` : '')
 + `<div class="row acts">${b.t ? '<a class="btn lien" href="#train">Ouvrir la séance</a><button class="pill" data-a="copier">Copier</button><button class="pill" data-a="deplacer">Déplacer</button>' : d.rest ? '' : '<a class="btn lien" href="#exos">Composer ma séance</a>'}${b.t || d.rest ? '<button class="pill" data-a="suppr">Supprimer</button>' : ''}</div>`;
 const som = f => S.reduce((a, [d, b]) => a + f(d, b), 0), ton = som(d => d.rest ? 0 : (d.x ?? []).reduce((a, e) => { const R = regl(e, d); return a + (R.h ? 0 : R.kg * R.r * e.d); }, 0));
 $('#wstats').innerHTML = [[`${som((d, b) => b.k)}<small>/ ${som((d, b) => b.t)}</small>`, 'séries'], [`${fr(ton / 1000)}<small>t</small>`, 'soulevées'], [txD(som((d, b) => b.t ? duree(d) : 0)), 'prévues']].map(([v, n]) => `<div><div class="num">${v}</div><p>${n}</p></div>`).join('');
 const T = Array(10).fill(0), K = Array(10).fill(0); S.forEach(([, b]) => b.M.t.forEach((v, i) => { T[i] += v; K[i] += b.M.k[i]; }));
 $('#wvol').innerHTML = MU.map((n, i) => `<div class="vol${T[i] > 20 ? ' trop' : ''}"><span>${n}</span><div><i class="p" style="width:${cl(T[i] / 24) * 100}%"></i><i style="width:${cl(K[i] / 24) * 100}%"></i></div><b class="num">${fr(K[i])} / ${fr(T[i])}</b></div>`).join('');
 dCycle(); }
function dCycle() { const c = cycle(), B = D.cycle ?? { b: 0, ratio: 3 };
 $('#wcs').textContent = !c ? 'à lancer' : c.fini ? 'terminé' : `semaine ${c.s + 1} sur ${c.n}`;
 $('#wcyc').innerHTML = `<div class="row blocs">${BLOCS.map(([, n], i) => `<button class="pill${i === B.b ? ' sel' : ''}" data-b="${i}">${n}</button>`).join('')}</div><div class="sem">${Array.from({ length: B.ratio + 1 }, (_, i) => `<div class="${c && i < c.s ? 'fait' : c && i === c.s ? 'la' : ''}${i === B.ratio ? ' dech' : ''}"><i></i>${i === B.ratio ? 'Décharge' : 'S' + (i + 1)}</div>`).join('')}</div><div class="row">${[[4, 'Débutant'], [3, 'Confirmé']].map(([r, t]) => `<button class="pill${r === B.ratio ? ' sel' : ''}" data-r="${r}">${t} ${r}:1</button>`).join('')}</div>`
 + `<p class="note" style="margin:12px 0">${!c ? 'Choisis un bloc, puis lance le cycle : les nouvelles séances prendront le bon objectif, avec moitié moins de séries en décharge.' : c.fini ? `Bloc ${c.nom} terminé. Refais un calcul de 1RM${c.b < 4 ? `, puis passe au bloc ${BLOCS[c.b + 1][1]}` : ''}.` : `Commencé le ${jour(c.deb, { day: 'numeric', month: 'long' })}. Les séances que tu crées suivent ce bloc.`}</p><div class="row">${!c ? '<button class="btn" data-c="go">Lancer le cycle</button>' : `${c.fini && c.b < 4 ? `<button class="btn" data-c="suite">Passer au bloc ${BLOCS[c.b + 1][1]}</button>` : ''}<button class="pill" data-c="go">Recommencer aujourd’hui</button><button class="pill" data-c="stop">Arrêter</button>`}</div>`; }

/* ---------- séance ---------- */
const TUILES = [['s', 'Séries'], ['r', 'Reps'], ['c', 'Charge'], ['t', 'Tempo'], ['p', 'Repos'], ['i', 'RIR']];
const valeur = (k, R) => ({ s: R.s, r: txR(R), c: txC(R), t: R.tp || '–', p: R.rp ? mmss(R.rp) : '–', i: R.ri ?? '–' })[k];
function dTrain(d, b) { const x = d.x ?? [], c = cycle(sel), o = obDe(d);
 $('#date').innerHTML = sel === today ? 'Aujourd’hui' : `${maj(jour(sel, { weekday: 'long' }))} <i>${jour(sel, { day: 'numeric', month: 'short' })}</i>`;
 $('#tsub').textContent = prefA() + (d.rest ? 'Jour de repos.' : !x.length ? 'Choisis une séance ou ajoute des exercices.' : b.fini ? `${nomDe(d)} terminée. Bien joué.` : `${nomDe(d)} : ${b.k} sur ${pl(b.t, 'série')}, environ ${txD(duree(d))}.`);
 const h = choixSeance(d); if ($('#plans').dataset.k !== h) { $('#plans').dataset.k = h; $('#plans').innerHTML = h; }
 $('#obj').hidden = d.rest || !x.length; $('#exc').hidden = !!d.rest; $('#modele').hidden = !x.length;
 const ho = pills(Object.entries(OBJECTIFS).map(([k, v]) => [k, v.n]), 'ob', d.ob ?? 'hyp'); if ($('#obs').dataset.k !== ho) { $('#obs').dataset.k = ho; $('#obs').innerHTML = ho; }
 $('#obt').innerHTML = `<p class="rep">${o.rep1.map(t => `<span>${t}</span>`).join('')}</p><p class="note">${o.cue}</p>${c && !c.fini ? `<p class="note cyc">${c.nom}, semaine ${c.s + 1} sur ${c.n}${c.dech ? ' : décharge' : ''}.</p>` : ''}`;
 $('#ex').innerHTML = x.map((e, i) => { const R = regl(e, d); return `<div class="ex"><div class="ent"><button class="nom" data-o="${i}"><b>${esc(e.n)}</b><em>${e.m.slice(0, 3).map(m => MU[m]).join(', ')}</em></button><button class="x" data-o="${i}" aria-label="Options : ${esc(e.n)}">⋯</button></div><div class="tuiles">${TUILES.map(([k, n]) => `<button data-t="${k}" data-i="${i}"><span>${k === 'r' && R.h && R.r === 1 ? 'Tenue' : n}</span><b>${valeur(k, R)}</b></button>`).join('')}</div>${e.note ? `<p class="note memo">${esc(e.note)}</p>` : ''}<div class="sets">${Array.from({ length: e.t }, (_, k) => `<button data-x="${i}" data-k="${k + 1}" class="${k < e.d ? 'on' : ''}" aria-pressed="${k < e.d}" aria-label="${esc(e.n)}, série ${k + 1}">${k + 1}</button>`).join('')}</div></div>`; }).join('') || '<p class="note" style="margin-bottom:12px">Chaque exercice aura ses boutons : séries, reps, charge, tempo, repos et RIR.</p>';
 $('#turn').textContent = back ? 'De face' : 'De dos'; }
/* de quel côté regarder */
const ARR = [1, 6, 7, 9], look = e => { focus = e ? e.m[0] : null; back = e ? +(ARR.includes(e.m[0]) || /triceps|front|face pull|y-t-w|oiseau|rotation externe/i.test(e.n) && e.m[0] !== 0) : 0; fk++; };
const nbS = (ob, j = sel) => { const c = cycle(j), s = OBJECTIFS[ob].s; return c?.dech && !c.fini ? Math.ceil(s / 2) : s; };
const neuve = (n, ob) => ({ n, m: exo(n)[1], t: nbS(ob), d: 0 });
function choisir(b) { const d = dayOf(sel);
 if (b.p === 'Repos') { look(null); stopRepos(); return d.x?.some(e => e.d) || !d.x?.length || d.rest ? put({ rest: !d.rest }) : avecRetour('Jour de repos.', () => put({ rest: true })); }
 const M = b.mo != null && modeles()[+b.mo], P = PLANS[b.p], c = cycle(sel), voulu = c && !c.fini && BLOCS[c.b][0], noms = P && (P.x ?? SPORTS[cfg().sport].prev);
 if (!d.rest && d.x?.length && (M ? d.nom === M.n : !d.nom && d.pl === b.p)) return;
 const ob = M ? M.ob : P.ob === 'hyp' ? (['hyp', 'fmax', 'exp'].includes(voulu) ? voulu : D.dernier?.ob ?? 'hyp') : P.ob === 'iso' && ['iso', 'rfd'].includes(voulu) ? voulu : P.ob;
 const faits = (d.x ?? []).filter(e => e.d), neufs = M ? structuredClone(M.x).map(e => ({ ...e, d: 0 })) : noms.map(n => neuve(n, ob)), x = [...faits, ...neufs.filter(e => !faits.some(f => f.n === e.n))];
 look(neufs[0]); const f = () => save('d-' + sel, { ob, x, ...(M ? { nom: M.n } : { pl: b.p }) }); d.x?.length && !d.rest ? avecRetour(`${M ? M.n : b.p} remplace la séance.`, f) : f(); }
function ajoute(n) { const d = dayOf(sel), c = cycle(sel), bl = c && !c.fini && BLOCS[c.b][0], ob = d.ob ?? (['fmax', 'exp'].includes(bl) ? bl : 'hyp'), e = neuve(n, ob); look(e); put({ rest: false, ob, x: [...(d.x ?? []), e] }); say(`${n} : ajouté ${sel === today ? 'aujourd’hui' : 'le ' + jour(sel, { day: 'numeric', month: 'long' })}`); }

/* ---------- repos entre les séries ---------- */
let fin = 0, dureeR = 1, tic = 0, son = null;
const bip = () => { if (!cfg().son || !son) return; [0, .22, .44].forEach((t, i) => { const o = son.createOscillator(), g = son.createGain(), a = son.currentTime + t; o.frequency.value = i === 2 ? 1175 : 880; g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(.25, a + .02); g.gain.exponentialRampToValueAtTime(.0001, a + .18); o.connect(g).connect(son.destination); o.start(a); o.stop(a + .2); }); };
const stopRepos = () => { clearInterval(tic); fin = 0; $('#repos').hidden = true; };
function majRepos() { const r = fin - Date.now(); if (r <= 0) { stopRepos(); bip(); navigator.vibrate?.(300); return say('Repos terminé. Série suivante.'); } $('#rt').textContent = mmss(Math.ceil(r / 1000)); $('#repos i').style.transform = `scaleX(${cl(r / dureeR)})`; }
function repos(s) { if (!s) return stopRepos(); try { son ??= new (window.AudioContext || window.webkitAudioContext)(); son.resume?.(); } catch (e) {} dureeR = s * 1000; fin = Date.now() + dureeR; clearInterval(tic); tic = setInterval(majRepos, 250); $('#repos').hidden = false; majRepos(); }

/* ---------- exercices ---------- */
const lignes = (R, pris, attr) => { let c = ''; return R.map(e => `${e[2] !== c ? `<h3>${esc(c = e[2])}</h3>` : ''}<div class="li"><button class="nom" data-${attr ? attr : 'f'}="${esc(e[0])}"><b>${esc(e[0])}</b><em>${e[1].map(m => MU[m]).join(', ')}${attr ? '' : ` · ${mat(e)}`}</em></button>${attr ? '' : `<button class="plus${pris.includes(e[0]) ? ' on' : ''}" data-add="${esc(e[0])}" aria-pressed="${pris.includes(e[0])}" aria-label="${pris.includes(e[0]) ? 'Retirer' : 'Ajouter'} : ${esc(e[0])}">${pris.includes(e[0]) ? '✓' : '+'}</button>`}</div>`).join(''); };
function dExos(d) { const pris = d.rest ? [] : (d.x ?? []).map(e => e.n), R = cherche(q, fm, fa);
 $('#esub').textContent = `${pl(R.length, 'exercice')}. + ajoute à\u00a0: ${prefA()}${sel === today ? 'aujourd’hui' : jour(sel, { weekday: 'short', day: 'numeric', month: 'short' })}${pris.length ? ` (${pris.length})` : ''}.`;
 const hm = pills(FILTRES.map(([n], i) => [i, n]), 'fm', fm), ha = pills(['Barre', 'Haltères', 'Kettlebell', 'Machine', 'Poulie', 'Poids du corps', 'Élastique', 'Autre'].map(n => [n, n]), 'fa', fa);
 for (const [s, h] of [['#fmus', hm], ['#fmat', ha]]) if ($(s).dataset.k !== h) { $(s).dataset.k = h; $(s).innerHTML = h; }
 const k = JSON.stringify([q, fm, fa, pris, C.perso?.length]); if ($('#chl').dataset.k === k) return; $('#chl').dataset.k = k;
 $('#chl').innerHTML = lignes(R, pris) + (!R.length ? '<p class="note">Aucun exercice trouvé.</p>' : '') + (q.trim() && !exo(q.trim()) ? `<h3>Créer « ${esc(q.trim())} » : muscle principal</h3><div class="row">${MU.map((m, i) => `<button class="pill" data-neuf="${i}">${m}</button>`).join('')}</div>` : ''); }

/* ---------- 1RM ---------- */
function dLift() { const c = cur(), B = barre(lift), w = c.w, b = best(lift), p = load(w);
 $('#lsub').textContent = prefA() + (cheer || (b ? `${lift} : 1RM estimée ${fr(b)} kg.` : 'Règle la charge et les répétitions d’une série lourde.'));
 const l = [...new Set([...LIFTS, ...Object.keys(L()).filter(n => L()[n].h?.length), lift])], h = pills(l.map(n => [n, n]), 'l', lift) + '<button class="pill" data-autre="1">Autre exercice…</button>'; if ($('#lifts').dataset.k !== h) { $('#lifts').dataset.k = h; $('#lifts').innerHTML = h; $('#lifts .sel')?.scrollIntoView({ block: 'nearest', inline: 'center' }); }
 $('#lw').innerHTML = `${fr(w, 2)}<small>kg</small>`; $('#ladj').innerHTML = (B ? [-10, -2.5, 2.5, 10] : [-10, -1, 1, 10]).map(v => `<button class="pill" data-w="${v}">${v > 0 ? '+' : '−'}${fr(Math.abs(v))}</button>`).join('');
 $('#lside').textContent = !B ? 'Charge totale' : p.length ? `Par côté : ${p.map(v => fr(v, 2)).join(' + ')}` : 'Barre seule, 20 kg'; $('#reps').textContent = `${reps} ${reps > 1 ? 'reps' : 'rep'}`;
 $('#lbest').textContent = b ? `1RM ${fr(b)} kg` : `1RM ${fr(rm1(w, reps))} kg`; $('#lrec').textContent = b ? 'meilleure série' : 'avec cette série';
 const ref = b || rm1(w, reps); $('#lpct').innerHTML = [95, 90, 85, 80, 75, 70, 60, 50, 30].map(k => `<div><em>${k} %</em><b>${fr(arr(ref * k / 100, lift), 2)}</b></div>`).join('');
 const H = c.h.slice(0, 8).reverse(), e = H.map(q => rm1(q.w, q.r)), mx = Math.max(...e, 1), mn = Math.min(...e, mx) * .6;
 $('#hist').innerHTML = H.map((q, i) => `<div class="${e[i] === mx ? 'top' : ''}">${fr(q.w)}×${q.r}<i style="height:${18 + (e[i] - mn) / (mx - mn || 1) * 50}px"></i>${jour(q.d, { day: 'numeric', month: 'numeric' })}</div>`).join(''); $('#hist').hidden = !H.length;
 $('#lnote').textContent = reps === 1 ? 'Une répétition : c’est ta 1RM mesurée.' : reps < 4 ? 'Sous 4 répétitions, l’estimation est moins fiable.' : reps > 20 ? 'Au-delà de 20 répétitions, l’estimation n’est plus fiable.' : 'Moyenne de Brzycki et de Prévost. Une fois la série enregistrée, tes séances calculent les charges en kilos.'; }
const versRM = (n, R) => { lift = n; if (R?.kg) { D.lifts = { ...L(), [n]: { h: [], ...L()[n], w: R.kg } }; if (!R.h) reps = R.r; } else if (!L()[n]) D.lifts = { ...L(), [n]: { w: barre(n) ? BARRE : 10, h: [] } }; note(); cheer = ''; fermer(); draw(); location.hash = 'lift'; };

/* ---------- fenêtre du bas ---------- */
const CREDIT = 'Anatomie 3D : <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener">CC Attribution 4.0 International</a>, modifiée. D’après le « Gym planner » de <a href="https://www.instagram.com/jafari.ai/" target="_blank" rel="noopener">@jafari.ai</a>.';
const gros = (v, u, k, ...st) => `<div class="regle"><button class="pill step" data-v${k}="${-st[0]}" aria-label="Moins">−</button><div class="num">${v}${u ? `<small>${u}</small>` : ''}</div><button class="pill step" data-v${k}="${st[0]}" aria-label="Plus">+</button></div>`;
const fixes = (l, k, sel) => `<div class="row fixes">${l.map(([v, t]) => `<button class="pill${v === sel ? ' sel' : ''}" data-f${k}="${v}">${t}</button>`).join('')}</div>`;
const suites = (a) => a.map(v => [v, v]);
function editeur(e, R) { switch (par) {
 case 's': return gros(R.s, R.s > 1 ? 'séries' : 'série', 's', 1) + fixes(suites([1, 2, 3, 4, 5, 6, 8]), 's', R.s);
 case 'r': return gros(R.r, R.r > 1 ? 'reps' : 'rep', 'r', 1) + fixes(suites([1, 3, 5, 6, 8, 10, 12, 15, 20]), 'r', R.r) + `<div class="goal"><span>Tenue par répétition<br><span class="note">0 : répétition dynamique</span></span><button class="pill step" data-vh="-1" aria-label="Moins de tenue">−</button><b>${R.h ? R.h + ' s' : '0'}</b><button class="pill step" data-vh="1" aria-label="Plus de tenue">+</button></div>`;
 case 'c': return gros(R.kg ? fr(R.kg, 2) : '–', 'kg', 'c', pas(e.n)) + (lourd(e.n) ? fixes([30, 40, 50, 60, 65, 70, 75, 80, 85, 90, 95].map(v => [v, v + ' %']), 'c', R.pc) + `<p class="note">${R.rm ? `${R.pc ? `${R.pc} % de ` : ''}1RM estimée : ${fr(R.rm)} kg.` : 'Pas encore de 1RM pour cet exercice : enregistre une série pour avoir la charge en kilos.'}</p>` : '') + `<div class="row" style="margin-top:12px">${lourd(e.n) ? '<button class="pill" data-g="rm">Calculer la 1RM</button>' : ''}<button class="pill" data-g="sanskg">Sans charge</button></div>`;
 case 't': { const t = R.tp ? R.tp.split('-') : ['–', '–', '–', '–']; return `<div class="tempo">${['Descente', 'En bas', 'Montée', 'En haut'].map((n, i) => `<div><span>${n}</span><button class="pill step" data-vt="1" data-i="${i}" aria-label="${n} : plus">+</button><b class="num">${t[i]}</b><button class="pill step" data-vt="-1" data-i="${i}" aria-label="${n} : moins">−</button></div>`).join('')}</div>${fixes([...suites(TEMPOS), ['', 'Sans tempo']], 't', R.tp)}<p class="note">En secondes. X : le plus vite possible.</p>`; }
 case 'p': return gros(mmss(R.rp), 'min', 'p', 15) + fixes([30, 60, 90, 120, 150, 180, 240, 300].map(v => [v, mmss(v)]), 'p', R.rp);
 default: return `<div class="regle"><div class="num">${R.ri ?? '–'}<small>en réserve</small></div></div>` + fixes([...suites([0, 1, 2, 3, 4, 5]), ['', 'Sans RIR']], 'i', R.ri ?? '') + '<p class="note">RIR : répétitions que tu pourrais encore faire à la fin de la série. 0 : échec.</p>'; } }
function drawSheet(d) { const b = $('#shb'), T = t => $('#sht').textContent = t, e = d.x?.[ouvert];
 if (gopen === 'partage') { T('Partager l’appli'); if ($('#copier')) return;
  b.innerHTML = `<div class="part"><img src="qr.svg" alt="QR code de l’appli" width="230" height="230"><div><p>Scanne le code, ou envoie le lien.</p><p><a href="${LIEN}">${LIEN.replace(/https:\/\/|\/$/g, '')}</a></p><div class="row"><button class="btn" id="envoyer" data-g="envoyer"${navigator.share ? '' : ' hidden'}>Envoyer le lien</button><button class="pill" id="copier" data-g="copier">Copier le lien</button></div><p class="note" id="msg" role="status"></p></div></div>`; return; }
 if (gopen === 'par') { if (!e) return; T(e.n); const R = regl(e, d), act = document.activeElement?.closest?.('#shb button') && JSON.stringify(document.activeElement.dataset);
  b.innerHTML = `<div class="scr seg onglets">${TUILES.map(([k, n]) => `<button class="pill${k === par ? ' sel' : ''}" data-par="${k}">${n}</button>`).join('')}</div><div class="edit">${editeur(e, R)}</div><div class="row fin"><button class="btn" data-g="ok">Terminé</button>${par === 'c' || d.x.length < 2 ? '' : '<button class="pill" data-g="partout">Pour toute la séance</button>'}</div>`;
  if (act) $$('#shb button').find(x => JSON.stringify(x.dataset) === act)?.focus({ preventScroll: true }); $('.onglets .sel')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return; }
 if (gopen === 'fiche') { const i = exo(fiche), dans = e && e.n === fiche; T(fiche); if (!i) return;
  b.innerHTML = `<p class="mus">${i[1].map((m, k) => `<span class="${k ? '' : 'un'}">${MU[m]}</span>`).join('')}<span>${mat(i)}</span></p>${i[4] ? `<p>${esc(i[4])}.</p>` : ''}${i[5] ? `<p class="note" style="margin-top:6px">Muscles : ${esc(i[5])}.</p>` : ''}${i[6] ? `<p class="note" style="margin-top:6px">${esc(i[6])}</p>` : ''}${i[3] ? `<p class="note" style="margin-top:6px">En anglais : ${esc(i[3])}</p>` : ''}`
  + (dans ? `<input class="field" id="memo" maxlength="120" placeholder="Ta consigne pour cet exercice" aria-label="Consigne" autocomplete="off" value="${esc(e.note)}" style="margin-top:14px"><div class="row" style="margin-top:12px"><button class="pill" data-g="haut"${ouvert ? '' : ' disabled'}>Monter</button><button class="pill" data-g="bas"${ouvert < d.x.length - 1 ? '' : ' disabled'}>Descendre</button><button class="pill" data-g="xdel">Retirer</button></div>` : '')
  + `<div class="row fin">${dans ? '<button class="btn" data-g="ok">Terminé</button>' : `<button class="btn" data-g="ajfiche">Ajouter à la séance</button>`}${lourd(fiche) ? '<button class="pill" data-g="rmf">Calculer la 1RM</button>' : ''}${i[2] === 'Mes exercices' && !dans ? '<button class="pill" data-g="pdel">Supprimer</button>' : ''}</div>`; return; }
 if (gopen === 'rm') { T('Choisir un exercice'); if (!$('#rmq')) b.innerHTML = '<input class="field" id="rmq" type="search" placeholder="Presse, rowing, curl…" aria-label="Chercher un exercice" autocomplete="off"><div id="rml" class="lst"></div>'; $('#rml').innerHTML = lignes(cherche(qr).filter(e => lourd(e[0]) || e[2] === 'Mes exercices'), [], 'rmn') || '<p class="note" style="margin-top:12px">Aucun exercice avec charge trouvé.</p>'; return; }
 if (gopen === 'modele') { T('Garder comme modèle'); if (!$('#mn')) b.innerHTML = `<p class="note">La séance, avec ses réglages, sera proposée pour tous les jours.</p><input class="field" id="mn" maxlength="24" placeholder="Nom : Force bas du corps" aria-label="Nom du modèle" autocomplete="off" value="${esc(d.nom)}" style="margin-top:12px"><div class="row fin"><button class="btn" data-g="mok">Garder</button></div>`; return; }
 if (gopen === 'equipe') { T('Équipe'); const S = Array.from({ length: 7 }, (_, i) => plus(lundi(today), i));
  if (!$('#an')) b.innerHTML = '<div id="al"></div><div class="row nv"><input class="field" id="an" maxlength="16" placeholder="Initiales ou pseudo" aria-label="Nom de l’athlète" autocomplete="off"><button class="btn" data-g="anew">Ajouter</button></div><p class="note" style="margin-top:12px">Chaque athlète a son agenda, ses 1RM et son cycle. Tout reste sur cet appareil : préfère des initiales ou un pseudo, et n’y note pas d’information médicale.</p>';
  $('#al').innerHTML = [{ id: '', n: 'Moi' }, ...athletes()].map(({ id, n }) => { const X = donnees(id), B = S.map(j => bilan(X['d-' + j] ?? {})).filter(b => b.t), f = B.filter(b => b.fini).length, pr = Object.keys(X).filter(k => k.startsWith('d-') && k.slice(2) >= today && X[k].x?.length && !X[k].rest && !bilan(X[k]).fini).sort()[0];
   return `<div class="goal"><button class="nom" data-g="avoir" data-v="${id}"><b>${esc(n)}</b><span class="note">${B.length ? `${f} sur ${pl(B.length, 'séance')} cette semaine` : 'Rien de prévu cette semaine'}${pr ? `. Prochaine : ${nomJour(pr.slice(2))}` : ''}</span></button>${id ? `<button class="x" data-g="adel" data-v="${id}" aria-label="Supprimer ${esc(n)}">×</button>` : ''}</div>`; }).join(''); return; }
 if (gopen === 'dates') { const n = cible.size, plein = geste === 'copier' ? [...pour].reduce((a, id) => { const X = donnees(id); return a + [...cible].filter(j => X['d-' + j]?.x?.length && !(id === act() && j === sel)).length; }, 0) : [...cible].filter(j => bilan(dayOf(j)).t).length; T(geste === 'copier' ? 'Copier la séance' : 'Déplacer la séance');
  b.innerHTML = `<p class="note">${esc(nomDe(d))}, ${nomJour(sel)}. ${geste === 'copier' ? 'Touche les jours où la copier.' : 'Touche le nouveau jour.'}</p><div class="moisn"><button class="pill step" data-mf="-1" aria-label="Mois précédent">‹</button><b>${maj(jour(moisF, { month: 'long', year: 'numeric' }))}</b><button class="pill step" data-mf="1" aria-label="Mois suivant">›</button></div>${grille(moisF, 'dj', j => cible.has(j))}${geste === 'copier' ? `${athletes().length ? `<p class="note">Pour :</p><div class="row fixes">${[['', 'Moi'], ...athletes().map(a => [a.id, a.n])].map(([id, n]) => `<button class="pill${pour.has(id) ? ' sel' : ''}" data-pour="${id}" aria-pressed="${pour.has(id)}">${esc(n)}</button>`).join('')}</div>${pour.size > 1 || !pour.has(act()) ? '<p class="note">Les charges suivent la 1RM de chacun, en %.</p>' : ''}` : ''}<p class="note">Ou chaque ${jour(sel, { weekday: 'long' })}, pendant :</p><div class="row fixes">${[2, 3, 4, 6, 8].map(v => `<button class="pill" data-sem="${v}">${v} sem.</button>`).join('')}</div>` : ''}${plein ? `<p class="note cyc">${plein > 1 ? `${plein} séances déjà prévues seront remplacées.` : 'Une séance déjà prévue sera remplacée.'}</p>` : ''}<div class="row fin"><button class="btn" data-g="dok"${n && pour.size ? '' : ' disabled'}>${geste === 'copier' ? `Copier${n ? ` sur ${pl(n, 'jour')}` : ''}` : 'Déplacer'}</button></div>`; return; }
 const g = cfg(); T('Réglages');
 b.innerHTML = `<div class="goal"><span>Sport<br><span class="note">Priorité : ${SPORTS[g.sport].q}. La séance Prévention suit ses zones : ${SPORTS[g.sport].z}.</span></span></div><div class="row">${Object.keys(SPORTS).map(n => `<button class="pill${n === g.sport ? ' sel' : ''}" data-g="sport" data-v="${n}">${n}</button>`).join('')}</div>`
 + `<div class="goal" style="margin-top:12px"><span>Son à la fin du repos</span><button class="pill${g.son ? ' sel' : ''}" data-g="son" aria-pressed="${!!g.son}">${g.son ? 'Activé' : 'Coupé'}</button></div>`
 + modeles().map((m, i) => `<div class="goal"><span>${esc(m.n)}<br><span class="note">Modèle, ${pl(m.x.length, 'exercice')}</span></span><button class="pill" data-g="mdel" data-v="${i}">Supprimer</button></div>`).join('')
 + `<div class="row" style="margin-top:12px"><button class="btn" data-g="ok">Terminé</button><button class="pill" data-g="demo">${demo ? 'Revenir à mes données' : 'Voir un exemple'}</button></div>`
 + `<div class="end"><p class="note">Ce que tu notes reste sur cet appareil, et s’efface si tu supprimes l’appli ou les données du navigateur. Pour les athlètes, préfère des initiales ou un pseudo, sans information médicale.</p><p class="note">Repères d’entraînement : cours EORM, renforcement musculaire. Ils aident à planifier et ne remplacent pas un avis médical.</p><p class="note">${CREDIT}</p></div>`; }
let lastF = null;
const sheet = (w = '') => { if (w && !gopen) lastF = document.activeElement; gopen = w; $('#shb').innerHTML = ''; $('#sheet').scrollTop = 0; document.body.classList.toggle('open', !!w); draw(); if (w) $('#shx').focus({ preventScroll: true }); else if (lastF?.isConnected) lastF.focus({ preventScroll: true }); };
const fermer = () => { gopen = ''; document.body.classList.remove('open'); };

/* ---------- vers le corps 3D ---------- */
const corps = b => ({ lv: -.1, m: b.m, rim: 0, slp: 0, all: b.fini ? 1 : 0 });
function scene(d, b) { if (!window.Gym) return; const x = d.rest ? [] : d.x ?? [], lun = lundi(sel), week = Array.from({ length: 7 }, (_, i) => { const j = plus(lun, i), e = dayOf(j), c = bilan(e), n = nomDe(e); return { ...corps(c), n: maj(jour(j, { weekday: 'short' })).replace('.', '') + ' ' + +j.slice(8), t: n.length > 12 ? n.slice(0, 11).trim() + '…' : n || '–', sel: j === sel, off: !!e.rest && j !== sel }; });
 const tags = view !== 'train' ? [] : MU.map((n, i) => ({ i, n, a: x.filter(e => e.m[0] === i) })).filter(t => t.a.length).map(({ i, n, a }) => { const k = a.reduce((v, e) => v + e.d, 0), t = a.reduce((v, e) => v + e.t, 0); return { i, n, t: `${k} sur ${t}`, on: k >= t }; });
 const l = load(Math.max(BARRE, cur().w)), M = view === 'exos' && focus != null ? Array.from({ length: 10 }, (_, i) => i === focus ? 1 : 0) : null;
 Gym.set({ view: view === 'week' && mode === 'mois' ? 'food' : view, ...corps(b), ...(M ? { m: M } : {}), ring: [0, 1, 2, 3].map(i => cl(b.f * 4 - i)), back: (view === 'train' || view === 'exos') && !!back, focus, fk, warm: b.fini, tags, tk: view === 'train' ? JSON.stringify(tags) : JSON.stringify(week.map(w => [w.n, w.t, w.sel])), week, lift: { key: l + 'kg', list: l, unit: 'kg' } }); }

/* ---------- actions ---------- */
const on = (q, f, e = 'click') => $(q).addEventListener(e, f), tap = (q, f) => on(q, e => { const b = e.target.closest('button'); b && !b.disabled && f(b.dataset, b); });
on('#prev', () => { sel = plus(sel, -1); look(null); draw(); }); on('#next', () => { sel = plus(sel, 1); look(null); draw(); }); on('#goalbtn', () => sheet('reglages')); on('#partager', () => sheet('partage')); on('#shx', () => sheet()); on('#veil', () => sheet());
on('#annuler', () => { const f = retour; $('#toast').classList.remove('on'); retour = null; f?.(); });
addEventListener('keydown', e => { if (!gopen) return; if (e.key === 'Escape') sheet(); if (e.key === 'Tab') { const f = $$('#sheet button:not(:disabled),#sheet input,#sheet a'), a = document.activeElement; if (e.shiftKey ? a === f[0] : a === f.at(-1)) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } } });
async function copier() { let ok = false; try { await navigator.clipboard.writeText(LIEN); ok = true; } catch (e) { const a = document.createElement('textarea'); a.value = LIEN; a.style.cssText = 'position:fixed;opacity:0'; $('#sheet').append(a); a.select(); try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); } $('#msg').textContent = ok ? 'Lien copié, colle-le dans WhatsApp.' : 'La copie n’a pas marché ici.'; }
const modX = f => { const x = structuredClone(dayOf(sel).x); f(x[ouvert], x); put({ x }); };
function regler(b) { const d = dayOf(sel), R = regl(d.x[ouvert], d), n = k => b['v' + k] !== undefined ? +b['v' + k] : null, f = k => b['f' + k];
 if (b.par) { par = b.par; return draw(); }
 if (n('s') != null || f('s')) return modX(e => { e.t = cl(f('s') ? +f('s') : e.t + n('s'), 1, 12); e.d = Math.min(e.d, e.t); });
 if (n('r') != null || f('r')) return modX(e => e.r = cl(f('r') ? +f('r') : R.r + n('r'), 1, 100));
 if (n('h') != null) return modX(e => { const s = R.h + n('h') > 10 ? 5 : 1; e.h = cl(R.h > 10 || n('h') > 0 && R.h === 10 ? R.h + n('h') * 5 : R.h + n('h') * s, 0, 300); });
 if (f('c')) return modX(e => { delete e.kg; e.pc = +f('c'); });
 if (n('c') != null) return modX(e => { e.kg = cl(R.kg ? R.kg + n('c') : n('c') > 0 ? mini(e.n) || n('c') : 0, 0, 500); });
 if (f('t') !== undefined) return modX(e => e.tp = f('t'));
 if (n('t') != null) return modX(e => { const t = (R.tp || '2-0-1-0').split('-'), i = +b.i, v = t[i] === 'X' ? 0 : +t[i]; t[i] = t[i] === 'X' ? (n('t') > 0 ? '1' : 'X') : i === 2 && v + n('t') < 1 ? 'X' : String(cl(v + n('t'), 0, 10)); e.tp = t.join('-'); });
 if (n('p') != null || f('p')) return modX(e => e.rp = cl(f('p') ? +f('p') : R.rp + n('p'), 0, 900));
 if (f('i') !== undefined) return modX(e => { e.ri = f('i') === '' ? '–' : +f('i'); }); }
tap('#sheet', b => { const d = dayOf(sel), e = d.x?.[ouvert];
 if (b.mf) { const m = dt(moisF); m.setMonth(m.getMonth() + +b.mf); moisF = iso(m); return draw(); }
 if (b.dj) { if (b.dj === sel && (geste === 'deplacer' || pour.size === 1 && pour.has(act()))) return; if (geste === 'deplacer') cible = new Set([b.dj]); else cible.has(b.dj) ? cible.delete(b.dj) : cible.add(b.dj); return draw(); }
 if (b.pour !== undefined) { pour.has(b.pour) ? pour.delete(b.pour) : pour.add(b.pour); return draw(); }
 if (b.sem) { cible = new Set(Array.from({ length: +b.sem - 1 }, (_, i) => plus(sel, 7 * (i + 1)))); if ([...pour].some(id => id !== act())) cible.add(sel); return draw(); }
 if (b.rmn) return versRM(b.rmn);
 switch (b.g) { case undefined: return gopen === 'par' ? regler(b) : undefined; case 'ok': return sheet(); case 'demo': fermer(); return swap(); case 'copier': return copier(); case 'envoyer': return navigator.share({ title: 'Planner Force', url: LIEN }).catch(e => { if (e.name !== 'AbortError') copier(); });
  case 'sport': return save('goals', { ...cfg(), sport: b.v }); case 'son': return save('goals', { ...cfg(), son: cfg().son ? 0 : 1 });
  case 'mdel': return avecRetour('Modèle supprimé.', () => saveC('modeles', modeles().filter((_, i) => i !== +b.v)));
  case 'partout': { const R = regl(e, d); put({ x: d.x.map(x => par === 's' ? { ...x, t: Math.max(R.s, x.d) } : par === 'r' ? { ...x, r: R.r, h: R.h } : par === 't' ? { ...x, tp: R.tp } : par === 'p' ? { ...x, rp: R.rp } : { ...x, ri: R.ri ?? '–' }) }); return say(`${TUILES.find(t => t[0] === par)[1]} : appliqué à toute la séance.`); }
  case 'sanskg': return modX(e => { e.kg = 0; }); case 'rm': return versRM(e.n, regl(e, d)); case 'rmf': return versRM(fiche, e?.n === fiche ? regl(e, d) : null);
  case 'ajfiche': fermer(); return ajoute(fiche); case 'pdel': fermer(); return avecRetour(`${fiche} : supprimé.`, () => saveC('perso', C.perso.filter(p => p.n !== fiche)));
  case 'haut': case 'bas': { const i = ouvert, j = i + (b.g === 'haut' ? -1 : 1), x = structuredClone(d.x); [x[i], x[j]] = [x[j], x[i]]; ouvert = j; return put({ x }); }
  case 'xdel': { const i = ouvert; fermer(); return avecRetour(`${e.n} : retiré.`, () => put({ x: d.x.filter((_, k) => k !== i) })); }
  case 'mok': { const n = $('#mn').value.trim(); if (!n) return $('#mn').focus(); const m = { n, ob: d.ob ?? 'hyp', x: d.x.map(e => ({ ...e, d: 0 })) }; fermer(); C.modeles = [...modeles().filter(k => k.n !== n), m]; put({ nom: n }); return say(`Modèle « ${n} » gardé.`); }
  case 'dok': { const js = [...cible], c = geste === 'copier', aut = c ? [...pour].filter(id => id !== act()) : []; fermer();
   /* pour un autre athlète, une charge en kilos devient un % de 1RM quand on le connaît, sinon elle est retirée */
   const pourAutre = e => { const o = structuredClone(e), rm = best(e.n); if (o.kg) { if (rm) o.pc = rn(o.kg / rm * 100); delete o.kg; } return o; };
   return avecRetour(c ? `Séance copiée : ${pl(js.length, 'jour')}${aut.length ? `, ${pl(pour.size, 'athlète')}` : ''}.` : `Séance déplacée : ${nomJour(js[0])}.`, () => { const de = 'd-' + sel, src = structuredClone(d);
    if (!c || pour.has(act())) js.forEach(j => { if (c && j === sel) return; D['d-' + j] = { ...structuredClone(src), x: src.x.map(e => ({ ...structuredClone(e), d: c ? 0 : e.d })) }; });
    aut.forEach(id => { const X = structuredClone(donnees(id)); js.forEach(j => X['d-' + j] = { ...structuredClone(src), x: src.x.map(e => ({ ...pourAutre(e), d: 0 })) }); poser(id, X); });
    if (!c) { delete D[de]; sel = js[0]; mois = sel.slice(0, 8) + '01'; } note(); draw(); }, aut); }
  case 'anew': { const n = $('#an').value.trim(); if (!n) return $('#an').focus(); if ([...athletes().map(a => a.n), 'Moi'].some(x => plat(x) === plat(n))) return say('Ce nom existe déjà.'); const id = Date.now().toString(36); C.athletes = [...athletes(), { id, n }]; $('#an').value = ''; poser(id, { goals: { ...cfg() } }); note(); draw(); return say(`${n} : ajouté.`); }
  case 'avoir': fermer(); return voir(b.v);
  case 'adel': { const n = nomA(b.v), v = b.v; if (v === act()) voir(''); return avecRetour(`${n} : supprimé, avec son suivi.`, () => { poser(v, null); saveC('athletes', athletes().filter(a => a.id !== v)); }, [v]); } } });
on('#sheet', e => { if (e.target.id === 'rmq') { qr = e.target.value; draw(); } if (e.target.id === 'memo') { const x = structuredClone(dayOf(sel).x); x[ouvert].note = e.target.value; D['d-' + sel].x = x; note(); dTrain(dayOf(sel), bilan(dayOf(sel))); } }, 'input');
on('#sheet', e => { if (e.key === 'Enter' && e.target.id === 'mn') $('[data-g=mok]').click(); if (e.key === 'Enter' && e.target.id === 'an') $('[data-g=anew]').click(); }, 'keydown');
tap('#plans', choisir); tap('#jourc', b => { if (b.p || b.mo != null) return choisir(b); if (b.a === 'suppr') return avecRetour('Séance supprimée.', () => save('d-' + sel, undefined)); if (b.a) { geste = b.a; cible = new Set(); pour = new Set([act()]); moisF = sel.slice(0, 8) + '01'; sheet('dates'); } });
tap('#obs', b => { const t = nbS(b.ob); D.dernier = ['hyp', 'fmax', 'exp'].includes(b.ob) ? { ob: b.ob } : D.dernier; put({ ob: b.ob, x: (dayOf(sel).x ?? []).map(({ n, m, d, o, note }) => ({ n, m, t: Math.max(t, d), d, ...(o ? { o } : {}), ...(note ? { note } : {}) })) }); say(`Repères ${OBJECTIFS[b.ob].n} appliqués à la séance.`); });
tap('#ex', b => { const d = dayOf(sel), x = structuredClone(d.x ?? []); if (b.o) { ouvert = +b.o; fiche = x[ouvert].n; look(x[ouvert]); return sheet('fiche'); } if (b.t) { ouvert = +b.i; par = b.t; if (focus !== x[ouvert].m[0]) look(x[ouvert]); return sheet('par'); } if (!b.x) return;
 const e = x[+b.x], avant = e.d; e.d = e.d === +b.k ? +b.k - 1 : +b.k; if (focus !== e.m[0]) look(e); put({ x, rest: false }); if (e.d > avant && sel === today) x.every(e => e.d >= e.t) ? stopRepos() : repos(regl(e, d).rp); });
on('#modele', () => sheet('modele')); on('#turn', () => { back = back ? 0 : 1; focus = null; fk++; draw(); }); on('#rx', stopRepos); on('#rplus', () => { fin += 3e4; dureeR = Math.max(dureeR, fin - Date.now()); majRepos(); });
on('#chq', e => { q = e.target.value; draw(); }, 'input'); const filtre = () => { const m = FILTRES[fm]?.[1]; look(m == null ? null : { n: FILTRES[fm][0], m: [m] }); draw(); };
tap('#fmus', b => { fm = fm === +b.fm ? -1 : +b.fm; filtre(); }); tap('#fmat', b => { fa = fa === b.fa ? '' : b.fa; draw(); });
tap('#chl', b => { if (b.f) { fiche = b.f; ouvert = -1; look({ n: b.f, m: exo(b.f)[1] }); return sheet('fiche'); } const d = dayOf(sel);
 if (b.neuf) { const n = q.trim().slice(0, 40); q = $('#chq').value = ''; C.perso = [...(C.perso ?? []), { n, m: [+b.neuf] }]; return ajoute(n); }
 if (!b.add) return; const i = d.rest ? -1 : (d.x ?? []).findIndex(e => e.n === b.add); i < 0 ? ajoute(b.add) : avecRetour(`${b.add} : retiré.`, () => put({ x: d.x.filter((_, k) => k !== i) })); });
const setLift = o => save('lifts', { ...L(), [lift]: { ...cur(), ...o } }); tap('#lifts', b => { if (b.autre) { qr = ''; return sheet('rm'); } lift = b.l; cheer = ''; draw(); }); tap('#ladj', b => { cheer = ''; setLift({ w: cl(cur().w + +b.w, mini(lift) || 1, 500) }); });
on('#rm', () => { reps = Math.max(1, reps - 1); cheer = ''; draw(); }); on('#rp', () => { reps = Math.min(30, reps + 1); cheer = ''; draw(); });
on('#lsave', () => { const c = cur(), b = best(lift), n = rm1(c.w, reps); cheer = b && n > b + .05 ? `Nouveau record : 1RM estimée ${fr(n)} kg, +${fr(n - b)}.` : `Noté : ${fr(c.w, 2)} kg × ${reps}. 1RM estimée ${fr(n)} kg.`; setLift({ h: [{ d: today, w: c.w, r: reps }, ...c.h].slice(0, 80) }); });
/* amène le début de la fiche du jour au-dessus du menu */
const montre = () => { const y = $('#jourc').getBoundingClientRect().top - innerHeight * .55; if (y > 0) scrollBy({ top: y, behavior: 'smooth' }); };
const bouge = s => { if (mode === 'mois') { const m = dt(mois); m.setMonth(m.getMonth() + s); mois = iso(m); sel = mois.slice(0, 7) === today.slice(0, 7) ? today : mois; } else { sel = plus(sel, 7 * s); mois = sel.slice(0, 8) + '01'; } draw(); };
on('#wprev', () => bouge(-1)); on('#wnext', () => bouge(1)); on('#wauj', () => { sel = today; mois = sel.slice(0, 8) + '01'; draw(); }); tap('#wmode', b => { mode = b.m; mois = sel.slice(0, 8) + '01'; draw(); });
tap('#aths', b => b.eq ? sheet('equipe') : voir(b.at)); tap('#mois', b => { if (!b.j) return; sel = b.j; if (sel.slice(0, 7) !== mois.slice(0, 7)) mois = sel.slice(0, 8) + '01'; draw(); montre(); });
tap('#wcyc', b => { const c = D.cycle, B = c ?? { b: 0, ratio: 3 }; if (b.b) return save('cycle', { ...B, deb: c?.deb ?? '9999-01-01', b: +b.b }); if (b.r) return save('cycle', { ...B, deb: c?.deb ?? '9999-01-01', ratio: +b.r }); if (b.c === 'stop') return save('cycle', { ...B, deb: '9999-01-01' }); save('cycle', { ...B, b: b.c === 'suite' ? B.b + 1 : B.b, deb: today }); });
on('#labels', e => { const b = e.target.closest('[data-d]'); if (!b) return; sel = plus(lundi(sel), +b.dataset.d); draw(); montre(); });

/* ---------- exemple ---------- */
function sample() { const N = { goals: { ...DEF }, cycle: { b: 0, ratio: 3, deb: plus(lundi(today), -7) } }, lun = lundi(today);
 const wo = (p, fait) => (PLANS[p].x ?? SPORTS.Football.prev).map(n => { const t = OBJECTIFS[PLANS[p].ob].s; return { n, m: exo(n)[1], t, d: fait ? t : 0 }; });
 const suite = ['Jambes', 'Poussée', 0, 'Tirage', 'Prévention', 'Pliométrie', 0];
 for (let k = -14; k < 21; k++) { const j = plus(lun, k), p = suite[(k + 14) % 7]; N['d-' + j] = p ? { pl: p, ob: PLANS[p].ob, x: wo(p, j < today) } : { rest: true }; }
 N['d-' + today] = { pl: 'Jambes', ob: 'hyp', x: wo('Jambes').map((e, i) => ({ ...e, d: [4, 2, 0, 0][i] })) };
 const hist = (a, s, n, r = 5) => Array.from({ length: n }, (_, i) => ({ d: plus(today, -i * 5 - 2), w: a - s * i, r })); N.lifts = { Squat: { w: 110, h: hist(110, 5, 6) }, 'Développé couché': { w: 82.5, h: hist(82.5, 2.5, 6) }, 'Soulevé de terre': { w: 140, h: hist(140, 5, 5) }, 'Hip thrust': { w: 130, h: hist(130, 10, 4, 8) } }; return N; }
const swap = () => { if (demo) { D = real; C = realC; demo = false; } else { rush(); real = D; realC = C; D = sample(); demo = true; const un = sample(), de = sample(); un.lifts.Squat.h = [{ d: today, w: 140, r: 4 }]; Object.keys(de).filter(k => k > 'd-' + plus(today, 2)).forEach(k => delete de[k]); exA = { a1: un, a2: de }; C = { ...structuredClone(C), act: '', athletes: [{ id: 'a1', n: 'Ailier 11' }, { id: 'a2', n: 'Pivot 5' }] }; } sel = today; mois = today.slice(0, 8) + '01'; look(null); cheer = ''; lift = 'Squat'; stopRepos(); $('#toast').classList.remove('on'); retour = null; scrollTo(0, 0); draw(); };

/* ---------- navigation et démarrage ---------- */
const go = () => { const h = location.hash.slice(1), v = ['week', 'train', 'exos', 'lift'].includes(h) ? h : 'week'; if (v !== view) { view = v; cheer = ''; if (gopen) fermer(); if (v === 'train') look(null); if (v === 'exos') return scrollTo(0, 0), filtre(); scrollTo(0, 0); } draw(); };
addEventListener('hashchange', go); addEventListener('gym', draw); addEventListener('resize', () => draw()); addEventListener('pagehide', () => att && rush());
document.addEventListener('visibilitychange', () => { if (document.hidden) return att && rush(); const n = iso(new Date()); if (n !== today) { if (sel === today) { sel = n; mois = n.slice(0, 8) + '01'; } today = n; draw(); } });
C = lireCle(CCOM); if (act() && !athletes().some(a => a.id === act())) C.act = ''; D = lireCle(cleDe(act())); go();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
