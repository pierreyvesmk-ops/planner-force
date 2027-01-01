/* Planner Force. D'après « Gym planner » de @jafari.ai, adapté. Contenu dans donnees.js et exercices.js, corps 3D dans corps.js. */
{
const LIEN = 'https://pierreyvesmk-ops.github.io/planner-force/', CLE = 'planner-force-1';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`), cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), rn = Math.round;
const fr = (x, d = 1) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: d }), pl = (n, m) => `${fr(n)} ${m}${n >= 2 ? 's' : ''}`;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }, plus = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const jour = (s, o) => dt(s).toLocaleDateString('fr-FR', o), maj = s => s[0].toUpperCase() + s.slice(1);
const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const TOUS = [...EXERCICES, ...EXTRAS], exo = n => TOUS.find(e => e[0] === n);

/* ---------- état et sauvegarde (sur l'appareil seulement) ---------- */
let D = {}, real = {}, demo = false, today = iso(new Date()), sel = today, view = 'today', cat = 0, fm = 'day', back = 0, wk = today, gopen = '', focus = null, fk = 0, lift = 'Squat', reps = 5, cheer = '', ouvert = -1, q = '';
const h0 = new Date().getHours(); let meal = h0 < 11 ? 0 : h0 < 15 ? 1 : h0 < 18 ? 3 : 2;
const pend = {};
const cfg = () => ({ ...DEF, ...D.goals }), dayOf = i => D['d-' + i] ?? {}, L = () => D.lifts ?? {};
const lire = () => { try { return JSON.parse(localStorage.getItem(CLE) || '{}') || {}; } catch (e) { return {}; } };
let tt; const say = t => { $('#toast').textContent = t; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 3600); };
function flush(id) { clearTimeout(pend[id]); delete pend[id]; const B = demo ? real : D; try { localStorage.setItem(CLE, JSON.stringify(B)); } catch (e) { say('Enregistrement impossible : la mémoire du téléphone est pleine ou bloquée.'); } }
function save(id, v) { D[id] = v; if (!demo) { clearTimeout(pend[id]); pend[id] = setTimeout(() => flush(id), 250); } draw(); }
const put = o => save('d-' + sel, { ...dayOf(sel), ...o });
const rush = () => Object.keys(pend).forEach(flush);
const where = () => $$('.where').forEach(e => e.textContent = demo ? 'Exemple : rien n’est enregistré.' : 'Enregistré sur cet appareil seulement.');

/* ---------- calculs ---------- */
const eat = d => (d.f ?? []).reduce((a, f) => { a.p += f.p * f.q; a.c += f.c * f.q; a.f += f.f * f.q; a.n[f.k] += f.q; return a; }, { p: 0, c: 0, f: 0, n: [0, 0, 0, 0] });
/* muscle principal : 1, muscle associé : 1/2 */
const parMuscle = x => { const t = Array(10).fill(0), k = Array(10).fill(0); x.forEach(e => e.m.forEach((m, i) => { const w = i ? .5 : 1; t[m] += e.t * w; k[m] += e.d * w; })); return { t, k }; };
function score(d) { const g = cfg(), x = d.x ?? [], t = x.reduce((a, e) => a + e.t, 0), k = x.reduce((a, e) => a + e.d, 0), e = eat(d), M = parMuscle(x);
 const ring = [cl((d.w ?? 0) / g.w), cl(e.p / g.p), d.rest ? 1 : t ? k / t : 0, cl((d.s ?? 0) / g.s)];
 return { ring, m: M.t.map((v, i) => v ? M.k[i] / v : 0), sets: [k, t], e, done: ring.filter(v => v >= .999).length }; }
/* 1RM estimée : moyenne de Brzycki (1993) et Prévost (2013 : Mayhew + Epley). Une seule répétition : mesure directe. */
const rm1 = (w, r) => { if (r <= 1) return w; const brz = w / (1.0278 - .0278 * r), may = w / (.522 + .419 * Math.exp(-.055 * r)), epl = w * (1 + .033 * r); return (brz + (may + epl) / 2) / 2; };
const BARRE = 20, DISQ = [20, 15, 10, 5, 2.5, 1.25], arr = w => rn(w / 2.5) * 2.5;
const load = w => { let r = (w - BARRE) / 2; const o = []; for (const p of DISQ) while (r >= p - 1e-6) { o.push(p); r -= p; } return o; };
const cur = () => ({ w: BARRE, h: [], ...L()[lift] }), best = n => Math.max(0, ...(L()[n]?.h ?? []).map(h => rm1(h.w, h.r)));
/* cycle : semaines de charge puis une de décharge */
function cycle(jourJ = today) { const c = D.cycle; if (c && c.ratio !== 4) c.ratio = 3; if (!c || jourJ < c.deb) return null; const s = Math.floor((dt(jourJ) - dt(c.deb) + 36e5 * 2) / 6048e5), n = c.ratio + 1; return { ...c, s, n, fini: s >= n, dech: s === c.ratio, nom: BLOCS[c.b][1] }; }
const obDe = d => OBJECTIFS[d.ob] ?? OBJECTIFS.hyp;
const chargeDe = (e, d) => { if (e.kg) return e.kg; const o = obDe(d), b = o.pc && best(e.n); return b ? Math.max(BARRE, arr(b * o.pc / 100)) : 0; };
const dose = (e, d) => { const o = obDe(d), kg = chargeDe(e, d), pc = !e.kg && kg ? ` (${o.pc} %)` : ''; return `${e.t} × ${e.r ?? o.r} ${o.u}${kg ? ` · ${fr(kg, 2)} kg${pc}` : ''}`; };

/* ---------- dessin ---------- */
function draw() { const d = dayOf(sel), g = cfg(), s = score(d);
 $$('.view').forEach(v => v.hidden = v.id !== 'v-' + view); $$('#tabs a').forEach(a => a.hash === '#' + view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 where(); if (gopen) drawSheet(d, g); ({ today: dToday, train: dTrain, food: dFood, lift: dLift, week: dWeek })[view](d, g, s); scene(s); }
const ro = (q, n, v, u, un, f) => { const e = $(q); if (!e.children.length) e.innerHTML = '<span class="lab"></span><b class="num"></b><span class="un"></span><span class="ln"><i></i></span>'; const c = e.children; c[0].textContent = n; c[1].innerHTML = `${v}${u ? `<small>${u}</small>` : ''}`; c[2].textContent = un; c[3].firstChild.style.width = cl(f) * 100 + '%'; };

function dToday(d, g, s) { const own = demo || Object.keys(D).some(k => k.startsWith('d-')), w = d.w ?? 0;
 $('#date').innerHTML = sel === today ? `Aujourd’hui` : `${maj(jour(sel, { weekday: 'long' }))} <i>${jour(sel, { day: 'numeric', month: 'short' })}</i>`;
 $('#next').disabled = sel >= today;
 const reste = [s.ring[0] < 1 && `encore ${pl(g.w - w, 'verre')}`, s.ring[1] < .999 && `${Math.ceil(g.p - s.e.p)} g de protéines`, s.ring[2] < 1 && (s.sets[1] ? `${pl(s.sets[1] - s.sets[0], 'série')}` : 'une séance ou un jour de repos'), s.ring[3] < 1 && 'le sommeil'].filter(Boolean);
 $('#sub').textContent = !own ? 'Bois un verre et regarde le corps se remplir.' : s.done === 4 ? 'Les quatre objectifs sont atteints.' : `${s.done} sur 4. Ensuite : ${reste[0]}.`;
 ro('#ro-w', 'Eau', w, '', `sur ${g.w} verres`, s.ring[0]); ro('#ro-p', 'Protéines', rn(s.e.p), 'g', `sur ${g.p} g`, s.ring[1]);
 ro('#ro-t', d.rest ? 'Repos' : d.pl ?? 'Séance', d.rest ? '✓' : s.sets[0], '', d.rest ? 'jour validé' : s.sets[1] ? `sur ${s.sets[1]} séries` : 'à choisir', s.ring[2]);
 ro('#ro-s', 'Sommeil', fr(d.s ?? 0), 'h', `sur ${fr(g.s)} h`, s.ring[3]); $('#ro-s').setAttribute('aria-label', `Sommeil : ${fr(d.s ?? 0)} heures sur ${fr(g.s)}. Modifier`);
 $('#wn').textContent = `${w} sur ${g.w}`; $('#wadd i').style.transform = `scaleX(${s.ring[0]})`; $('#wsub').disabled = !w; }

/* ---------- fenêtre du bas ---------- */
const CREDIT = 'Anatomie 3D : <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener">CC Attribution 4.0 International</a>, modifiée. D’après le « Gym planner » de <a href="https://www.instagram.com/jafari.ai/" target="_blank" rel="noopener">@jafari.ai</a>.';
const pm = (k, n, u, v, st) => `<div class="goal"><span>${n}<br><span class="note">${u}</span></span><button class="pill step" data-g="${k}" data-s="${-st}" aria-label="Moins : ${n}">−</button><b>${v}</b><button class="pill step" data-g="${k}" data-s="${st}" aria-label="Plus : ${n}">+</button></div>`;
function drawSheet(d, g) { const b = $('#shb'), T = t => $('#sht').textContent = t;
 if (gopen === 'sleep') { T('Sommeil'); if (!$('#sleep')) b.innerHTML = '<div class="num big" id="sn"></div><p class="note" id="sg"></p><input type="range" id="sleep" min="0" max="12" step=".5" aria-label="Heures dormies la nuit dernière"><button class="btn" data-g="ok" style="margin-top:12px">Terminé</button>';
  $('#sn').innerHTML = `${fr(d.s ?? 0)}<small>heures</small>`; $('#sg').textContent = `Ton objectif : ${fr(g.s)} heures.`; $('#sleep').value = d.s ?? 0; $('#sleep').style.setProperty('--v', (d.s ?? 0) / 12 * 100 + '%'); return; }
 if (gopen === 'partage') { T('Partager l’appli'); if ($('#copier')) return;
  b.innerHTML = `<div class="part"><img src="qr.svg" alt="QR code de l’appli" width="230" height="230"><div><p>Scanne le code, ou envoie le lien.</p><p><a href="${LIEN}">${LIEN.replace(/https:\/\/|\/$/g, '')}</a></p><div class="row"><button class="btn" id="envoyer" data-g="envoyer"${navigator.share ? '' : ' hidden'}>Envoyer le lien</button><button class="pill" id="copier" data-g="copier">Copier le lien</button></div><p class="note" id="msg" role="status"></p></div></div>`; return; }
 if (gopen === 'exo') { const e = d.x?.[ouvert]; if (!e) return; const i = exo(e.n), o = obDe(d), kg = chargeDe(e, d); T(e.n);
  const r = e.r ?? o.r; b.innerHTML = `<p class="mus">${e.m.map((m, k) => `<span class="${k ? '' : 'un'}">${MU[m]}</span>`).join('')}</p>${i ? `<p>${esc(i[4])}.</p>${i[6] ? `<p class="note" style="margin-top:6px">${esc(i[6])}</p>` : ''}` : ''}<div style="margin-top:12px">${pm('xr', maj(o.u.startsWith('×') ? 'répétitions' : o.u === 'reps' ? 'répétitions' : o.u), o.u.startsWith('×') ? `${o.u.slice(2)} par répétition` : 'par série', r, 1)}${pm('xk', 'Charge', kg ? (e.kg ? 'choisie pour cette séance' : `${o.pc} % de ta 1RM estimée`) : LIFTS.includes(e.n) ? 'enregistre une série dans Charge pour la calculer' : 'kg', kg ? fr(kg, 2) : '–', 2.5)}</div><div class="row" style="margin-top:14px"><button class="btn" data-g="ok">Terminé</button><button class="pill" data-g="xdel">Retirer de la séance</button></div>`; return; }
 if (gopen === 'choix') { T('Ajouter un exercice'); if (!$('#chq')) b.innerHTML = `<input class="field" id="chq" type="search" placeholder="Squat, ischios, pliométrie…" aria-label="Chercher un exercice" autocomplete="off"><div id="chl"></div>`; return liste(); }
 const act = document.activeElement?.dataset, prot = `${fr(1.6 * g.kg, 0)} à ${fr(2.2 * g.kg, 0)} g`; T('Objectifs et réglages');
 b.innerHTML = pm('kg', 'Poids du corps', `kg. Protéines du cours : ${prot} par jour`, g.kg, 1) + GOALS.map(([k, n, u, st]) => pm(k, n, u, fr(g[k]), st)).join('')
 + `<div class="goal"><span>Sport<br><span class="note">Priorité : ${SPORTS[g.sport].q}. Zones : ${SPORTS[g.sport].z}.</span></span></div><div class="row">${Object.keys(SPORTS).map(n => `<button class="pill${n === g.sport ? ' sel' : ''}" data-g="sport" data-v="${n}">${n}</button>`).join('')}</div>`
 + `<div class="goal" style="margin-top:12px"><span>Son à la fin du repos</span><button class="pill${g.son ? ' sel' : ''}" data-g="son" aria-pressed="${!!g.son}">${g.son ? 'Activé' : 'Coupé'}</button></div>`
 + `<div class="row" style="margin-top:12px"><button class="btn" data-g="ok">Terminé</button><button class="pill" data-g="demo">${demo ? 'Revenir à mes données' : 'Voir un exemple'}</button></div>`
 + `<div class="end"><p class="note">Ce que tu notes reste sur cet appareil, et s’efface si tu supprimes l’appli ou les données du navigateur.</p><p class="note">Repères d’entraînement : cours EORM, renforcement musculaire. Ils aident à planifier et ne remplacent pas un avis médical.</p><p class="note">${CREDIT}</p></div>`;
 if (act?.g) $$('#shb [data-g]').find(e => e.dataset.g === act.g && e.dataset.s === act.s && e.dataset.v === act.v)?.focus({ preventScroll: true }); }
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
function liste() { const mots = plat(q).split(/\s+/).filter(Boolean), pris = (dayOf(sel).x ?? []).map(e => e.n), R = TOUS.filter(e => { const t = plat([e[0], e[2], e[3], e[5], ...e[1].map(m => MU[m])].join(' ')); return mots.every(m => t.includes(m)); }); let c = '';
 $('#chl').innerHTML = R.map(e => `${e[2] !== c ? `<h3>${esc(c = e[2])}</h3>` : ''}<button data-add="${esc(e[0])}"${pris.includes(e[0]) ? ' disabled' : ''}><span><b>${esc(e[0])}</b><em>${e[1].map(m => MU[m]).join(', ')}</em></span><u aria-hidden="true">${pris.includes(e[0]) ? '✓' : '+'}</u></button>`).join('')
 + (q.trim() && !R.some(e => plat(e[0]) === plat(q.trim())) ? `<h3>Créer « ${esc(q.trim())} »</h3><div class="row">${MU.map((m, i) => `<button class="pill" data-neuf="${i}">${m}</button>`).join('')}</div>` : ''); }
let lastF = null;
const sheet = (w = '') => { if (w && !gopen) lastF = document.activeElement; gopen = w; $('#shb').innerHTML = ''; $('#sheet').scrollTop = 0; document.body.classList.toggle('open', !!w); draw(); if (w) $('#shx').focus({ preventScroll: true }); else lastF?.focus?.({ preventScroll: true }); };

/* ---------- séance ---------- */
const nomsDe = p => PLANS[p].x ?? SPORTS[cfg().sport].prev;
function dTrain(d, g, s) { const x = d.x ?? [], c = cycle(sel), o = obDe(d), P = PLANS[d.pl];
 $('#tsub').textContent = d.rest ? 'Jour de repos. Il compte comme réussi.' : !x.length ? `${g.sport} : priorité ${SPORTS[g.sport].q}.` : s.sets[0] === s.sets[1] ? `${d.pl ?? 'Séance'} terminée. Bien joué.` : `${s.sets[0]} sur ${pl(s.sets[1], 'série')}.`;
 const pk = JSON.stringify([d.rest, d.pl]); if ($('#plans').dataset.k !== pk) { $('#plans').dataset.k = pk; $('#plans').innerHTML = [...Object.keys(PLANS), 'Repos'].map(n => `<button class="pill${(n === 'Repos' ? d.rest : !d.rest && d.pl === n) ? ' sel' : ''}" data-p="${n}">${n}</button>`).join(''); }
 $('#obj').hidden = d.rest || !x.length; $('#exc').hidden = !!d.rest;
 const obs = P?.ob ?? ['hyp', 'fmax', 'exp']; $('#obs').hidden = obs.length < 2; $('#obs').innerHTML = obs.map(k => `<button class="pill${k === (d.ob ?? 'hyp') ? ' sel' : ''}" data-ob="${k}">${OBJECTIFS[k].n}</button>`).join('');
 $('#obt').innerHTML = `${obs.length < 2 ? `<h2>${o.n}</h2>` : ''}<p class="rep">${o.rep1.map(t => `<span>${t}</span>`).join('')}</p><p class="note">${o.cue}</p>${c && !c.fini ? `<p class="note cyc">${c.nom}, semaine ${c.s + 1} sur ${c.n}${c.dech ? ' : décharge, séries divisées par deux' : ''}.</p>` : ''}`;
 $('#ex').innerHTML = x.map((e, i) => `<div class="ex"><button class="nom" data-o="${i}"><b>${esc(e.n)}</b><em>${dose(e, d)}</em></button><div class="sets">${Array.from({ length: e.t }, (_, k) => `<button data-x="${i}" data-k="${k + 1}" class="${k < e.d ? 'on' : ''}" aria-pressed="${k < e.d}" aria-label="${esc(e.n)}, série ${k + 1}">${k + 1}</button>`).join('')}${e.t < 8 ? `<button class="more" data-more="${i}" aria-label="Une série de plus : ${esc(e.n)}">+</button>` : ''}</div></div>`).join('') || '<p class="note" style="margin-bottom:12px">Choisis une séance ci-dessus. À chaque série finie, le muscle s’allume et le repos démarre.</p>';
 $('#turn').textContent = back ? 'Voir de face' : 'Voir de dos'; }
/* de quel côté regarder */
const ARR = [1, 6, 7, 9], look = e => { focus = e ? e.m[0] : null; back = e ? +(ARR.includes(e.m[0]) || /triceps|front|face pull|y-t-w|rotation externe/i.test(e.n) && e.m[0] !== 0) : 0; fk++; };
const neuve = (n, ob) => { const c = cycle(sel), s = OBJECTIFS[ob].s; return { n, m: exo(n)[1], t: c?.dech && !c.fini ? Math.ceil(s / 2) : s, d: 0 }; };
function choisir(p) { const d = dayOf(sel), noms = nomsDe(p), obs = PLANS[p].ob, c = cycle(sel), voulu = c && !c.fini ? BLOCS[c.b][0] : D.dernier?.ob, ob = obs.includes(voulu) ? voulu : obs[0], vieux = d.x ?? [];
 const garde = vieux.filter(e => (e.o || e.d > 0) && !noms.includes(e.n)); look({ n: noms[0], m: exo(noms[0])[1] });
 put({ rest: false, pl: p, ob, x: [...noms.map(n => vieux.find(e => e.n === n && e.d) ?? neuve(n, ob)), ...garde] }); }
function ajoute(n, m) { const d = dayOf(sel), ob = d.ob ?? 'hyp', e = { ...(exo(n) ? neuve(n, ob) : { n, m, t: OBJECTIFS[ob].s, d: 0 }), o: 1 }; look(e); gopen = ''; document.body.classList.remove('open'); put({ rest: false, ob, x: [...(d.x ?? []), e] }); say(`${n} : ajouté`); }

/* ---------- repos entre les séries ---------- */
let fin = 0, duree = 1, tic = 0, son = null;
const bip = () => { if (!cfg().son || !son) return; [0, .22, .44].forEach((t, i) => { const o = son.createOscillator(), g = son.createGain(), a = son.currentTime + t; o.frequency.value = i === 2 ? 1175 : 880; g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(.25, a + .02); g.gain.exponentialRampToValueAtTime(.0001, a + .18); o.connect(g).connect(son.destination); o.start(a); o.stop(a + .2); }); };
const stopRepos = () => { clearInterval(tic); fin = 0; $('#repos').hidden = true; };
function majRepos() { const r = fin - Date.now(); if (r <= 0) { stopRepos(); bip(); navigator.vibrate?.(300); return say('Repos terminé. Série suivante.'); } const s = Math.ceil(r / 1000); $('#rt').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; $('#repos i').style.transform = `scaleX(${cl(r / duree)})`; }
function repos(s) { try { son ??= new (window.AudioContext || window.webkitAudioContext)(); son.resume?.(); } catch (e) {} duree = s * 1000; fin = Date.now() + duree; clearInterval(tic); tic = setInterval(majRepos, 250); $('#repos').hidden = false; majRepos(); }

/* ---------- repas ---------- */
const wedge = (r, a, b) => { const p = t => [240 + Math.sin(t) * r, 240 - Math.cos(t) * r].map(v => v.toFixed(1)).join(' '); return `M240 240L${p(a)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${p((a + b) / 2)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${p(b)}Z`; };
const WG = [[Math.PI, Math.PI * 2, '#17502f', '#2f8757'], [0, Math.PI / 2, '#8f3208', '#cf5217'], [Math.PI / 2, Math.PI, '#5f4412', '#96702a']];
$('#plate').innerHTML = `<defs>${WG.map((w, i) => `<radialGradient id="pg${i}" gradientUnits="userSpaceOnUse" cx="240" cy="240" r="186"><stop stop-color="${w[3]}"/><stop offset=".55" stop-color="${w[3]}"/><stop offset="1" stop-color="${w[2]}"/></radialGradient>`).join('')}<linearGradient id="plate-rim" x1=".15" y1="0" x2=".8" y2="1"><stop stop-color="#4b525e"/><stop offset=".32" stop-color="#20242b"/><stop offset=".7" stop-color="#15181d"/><stop offset="1" stop-color="#3a404a"/></linearGradient><linearGradient id="plate-edge" x1=".2" y1="0" x2=".75" y2="1"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".75" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".4"/></linearGradient><radialGradient id="plate-well" cx=".5" cy=".46"><stop offset=".55" stop-color="#101317"/><stop offset=".93" stop-color="#0a0c0f"/><stop offset="1" stop-color="#050607"/></radialGradient><radialGradient id="plate-sh"><stop offset=".7" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="plate-gl" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity=".20"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><ellipse cx="240" cy="272" rx="238" ry="226" fill="url(#plate-sh)"/><circle cx="240" cy="240" r="226" fill="url(#plate-rim)" stroke="url(#plate-edge)" stroke-width="1.4"/><circle cx="240" cy="240" r="188" fill="url(#plate-well)"/><circle cx="240" cy="240" r="188.600" fill="none" stroke="url(#plate-edge)" stroke-width="1" transform="rotate(180 240 240)"/>${WG.map((w, i) => `<path class="pw" id="pw${i}" fill="url(#pg${i})" d="${wedge(.1, w[0], w[1])}"/>`).join('')}<circle cx="240" cy="240" r="187" fill="url(#plate-gl)"/><path d="M240 52V428M240 240H428" stroke="#0a0c0f" stroke-width="7"/>${[[146, 234], [332, 160], [332, 316]].map(([x, y], i) => `<text id="pt${i}" x="${x}" y="${y}" font-size="38" letter-spacing="-1.5"></text><text id="pu${i}" x="${x}" y="${y + 26}" font-size="17" style="font-weight:500"></text>`).join('')}`;
function dFood(d, g, s) { const e = s.e, plan = fm === 'plan'; $$('#fmode .pill').forEach(b => b.classList.toggle('sel', b.dataset.m === fm)); $('#plan').hidden = !plan; ['#pstage', '#fadd', '#flist'].forEach(q => $(q).hidden = plan);
 if (plan) { const P = D.plan ?? {}, m = D.shop?.i ?? []; $('#fsub').textContent = 'Écris tes menus une fois, puis fais tes courses avec la liste.';
  if (!$('#pt').children.length) $('#pt').innerHTML = '<u></u>' + MEALS.slice(0, 3).map(n => `<u>${n}</u>`).join('') + DAYS.map((n, i) => `<b>${n}</b>` + [0, 1, 2].map(k => `<input class="field" data-c="${i}${k}" placeholder="${MEALS[k]}" aria-label="${n}, ${MEALS[k]}" maxlength="60" autocomplete="off">`).join('')).join('');
  $$('#pt input').forEach(i => { if (i !== document.activeElement) i.value = P['c' + i.dataset.c] ?? ''; });
  $('#shop').innerHTML = m.map((q, i) => `<div class="it"><label><input type="checkbox" data-sc="${i}" ${q.d ? 'checked' : ''}><span>${esc(q.n)}</span></label><button class="x" data-sx="${i}" aria-label="Retirer ${esc(q.n)}">×</button></div>`).join('') || '<p class="note">La liste est vide.</p>'; return; }
 $('#fsub').textContent = !e.p && !e.c && !e.f ? 'Touche un aliment pour le mettre dans l’assiette.' : s.ring[1] >= 1 ? `${rn(e.p)} g de protéines. Objectif atteint.` : `${rn(e.p)} g de protéines, encore ${Math.ceil(g.p - e.p)} g.`;
 const part = [cl(e.n[2] / g.v), s.ring[1], cl(e.n[1] / g.c)], tx = [[fr(e.n[2]), `sur ${g.v} fruits, lég.`], [rn(e.p), `sur ${g.p} g prot.`], [fr(e.n[1]), `sur ${g.c} féculents`]];
 WG.forEach((w, i) => { const p = $('#pw' + i), q = wedge(Math.max(.1, Math.sqrt(part[i]) * 192), w[0], w[1]); p.setAttribute('d', q); p.style.d = `path("${q}")`; $('#pt' + i).textContent = tx[i][0]; $('#pu' + i).textContent = tx[i][1]; });
 $('#macro').innerHTML = [['Protéines', e.p], ['Glucides', e.c], ['Lipides', e.f]].map(([n, v]) => `<div><b class="num">${rn(v)} g</b><span>${n}</span></div>`).join('') + `<div><b class="num">${fr(e.p * 4 + e.c * 4 + e.f * 9, 0)}</b><span>kcal</span></div>`;
 $('#fday').textContent = sel === today ? 'Mangé aujourd’hui' : 'Mangé le ' + jour(sel, { day: 'numeric', month: 'long' });
 $('#meals').innerHTML = MEALS.map((n, i) => `<button class="pill${i === meal ? ' sel' : ''}" data-me="${i}">${n}</button>`).join(''); $('#cats').innerHTML = CATS.map((n, i) => `<button class="pill${i === cat ? ' sel' : ''}" data-ca="${i}">${n}</button>`).join('');
 $('#foods').innerHTML = FOODS.map((f, i) => f[5] !== cat ? '' : `<button data-f="${i}"><div><b>${f[0]}</b><span>${f[1]}</span></div><em>${rn(f[[2, 3, 3, 4][cat]])} g ${['prot.', 'gluc.', 'gluc.', 'lip.'][cat]}</em><u aria-hidden="true">+</u></button>`).join('');
 const F = d.f ?? []; $('#fk').textContent = F.length ? pl(F.reduce((a, f) => a + f.q, 0), 'portion') : '';
 $('#eaten').innerHTML = MEALS.map((n, k) => { const q = F.map((f, i) => [f, i]).filter(([f]) => f.m === k); return q.length ? `<h3>${n}</h3>` + q.map(([f, i]) => `<div class="it"><span>${esc(f.n)}${f.q > 1 ? ` ×${f.q}` : ''}</span><em>${rn(f.p * f.q)} g prot.</em><button class="x" data-fx="${i}" aria-label="Enlever une portion : ${esc(f.n)}">−</button></div>`).join('') : ''; }).join('') || '<p class="note">L’assiette est vide.</p>'; }

/* ---------- charge ---------- */
function dLift() { const c = cur(), p = load(c.w), b = best(lift), rmv = rm1(c.w, reps);
 $('#lsub').textContent = cheer || (b ? `1RM estimée : ${fr(b)} kg.` : 'Règle la barre et les répétitions, puis enregistre ta série.');
 if ($('#lifts').dataset.k !== lift) { $('#lifts').dataset.k = lift; $('#lifts').innerHTML = LIFTS.map(n => `<button class="pill${n === lift ? ' sel' : ''}" data-l="${n}">${n}</button>`).join(''); }
 $('#lw').innerHTML = `${fr(c.w, 2)}<small>kg</small>`; $('#ladj').innerHTML = [-10, -2.5, 2.5, 10].map(v => `<button class="pill" data-w="${v}">${v > 0 ? '+' : '−'}${fr(Math.abs(v))}</button>`).join('');
 $('#lside').textContent = p.length ? `Par côté : ${p.map(v => fr(v, 2)).join(' + ')}` : 'Barre seule, 20 kg'; $('#reps').textContent = `${reps} ${reps > 1 ? 'reps' : 'rep'}`;
 $('#lbest').textContent = b ? `1RM ${fr(b)} kg` : 'Ta progression'; $('#lrec').textContent = b ? 'estimée' : '';
 $('#lpct').innerHTML = b ? [95, 90, 85, 80, 70, 60, 50, 40, 30].map(k => { const w = Math.max(BARRE, arr(b * k / 100)); return `<button data-pc="${w}" class="${w === c.w ? 'sel' : ''}"><em>${k} %</em><b>${fr(w, 2)}</b></button>`; }).join('') : '';
 const h = c.h.slice(0, 8).reverse(), e = h.map(q => rm1(q.w, q.r)), mx = Math.max(...e, 1), mn = Math.min(...e, mx) * .6;
 $('#hist').innerHTML = h.map((q, i) => `<div class="${e[i] === mx ? 'top' : ''}">${fr(q.w)}×${q.r}<i style="height:${18 + (e[i] - mn) / (mx - mn || 1) * 50}px"></i>${jour(q.d, { day: 'numeric', month: 'numeric' })}</div>`).join(''); $('#hist').hidden = !h.length;
 $('#lnote').textContent = reps > 1 && reps < 4 ? 'Sous 4 répétitions, l’estimation est moins fiable.' : reps > 20 ? 'Au-delà de 20 répétitions, l’estimation n’est plus fiable.' : b ? 'Moyenne de Brzycki et de Prévost. Touche un pourcentage pour charger la barre.' : `Cette série donnerait une 1RM de ${fr(rmv)} kg.`; }

/* ---------- semaine ---------- */
function dWeek(d, g) { const ds = DAYS.map((_, i) => plus(wk, i - 6)), past = ds.filter(i => Object.keys(dayOf(i)).length), S = past.map(i => score(dayOf(i))), av = f => past.length ? past.reduce((a, i, k) => a + f(dayOf(i), S[k]), 0) / past.length : 0;
 $('#wtitle').innerHTML = wk === today ? '7 derniers jours' : `7 jours <i>au ${jour(wk, { day: 'numeric', month: 'short' })}</i>`;
 let st = 0, i = today; if (score(dayOf(i)).done < 3) i = plus(i, -1); while (score(dayOf(i)).done >= 3 && st < 999) { st++; i = plus(i, -1); }
 $('#wsubt').textContent = st > 1 ? `${st} jours de suite avec 3 objectifs sur 4.` : st ? 'Un bon jour. Un deuxième lance la série.' : 'Atteins 3 objectifs sur 4 pour lancer une série.'; $('#wnext').disabled = wk >= today;
 $('#wstats').innerHTML = [['Séances', S.filter(q => q.sets[1] && q.sets[0] === q.sets[1]).length, 'finies'], ['Eau par jour', fr(av(q => q.w ?? 0)), 'verres'], ['Protéines par jour', rn(av((q, s) => s.e.p)), 'g'], ['Sommeil par nuit', fr(av(q => q.s ?? 0)), 'h']].map(([n, v, u]) => `<div><p>${n}</p><div class="num">${v}<small>${u}</small></div></div>`).join('');
 const V = Array(10).fill(0); ds.forEach(i => parMuscle(dayOf(i).x ?? []).k.forEach((v, m) => V[m] += v));
 $('#wvol').innerHTML = MU.map((n, i) => `<div class="vol${V[i] >= 10 && V[i] <= 20 ? ' ok' : V[i] > 20 ? ' trop' : ''}"><span>${n}</span><div><i style="width:${cl(V[i] / 24) * 100}%"></i></div><b class="num">${fr(V[i])}</b></div>`).join('');
 const c = cycle(), B = D.cycle ?? { b: 0, ratio: 3 };
 $('#wcs').textContent = !c ? 'à lancer' : c.fini ? 'terminé' : `semaine ${c.s + 1} sur ${c.n}`;
 $('#wcyc').innerHTML = `<div class="row blocs">${BLOCS.map(([, n], i) => `<button class="pill${i === B.b ? ' sel' : ''}" data-b="${i}">${n}</button>`).join('')}</div><div class="sem">${Array.from({ length: B.ratio + 1 }, (_, i) => `<div class="${c && i < c.s ? 'fait' : c && i === c.s ? 'la' : ''}${i === B.ratio ? ' dech' : ''}"><i></i>${i === B.ratio ? 'Décharge' : 'S' + (i + 1)}</div>`).join('')}</div><div class="row">${[[4, 'Débutant'], [3, 'Confirmé']].map(([r, t]) => `<button class="pill${r === B.ratio ? ' sel' : ''}" data-r="${r}">${t} ${r}:1</button>`).join('')}</div>`
 + `<p class="note" style="margin:12px 0">${!c ? 'Choisis un bloc, puis lance le cycle : la séance proposera le bon objectif et allégera la semaine de décharge.' : c.fini ? `Bloc ${c.nom} terminé. Refais un test de charge${c.b < 4 ? `, puis passe au bloc ${BLOCS[c.b + 1][1]}` : ''}.` : `Commencé le ${jour(c.deb, { day: 'numeric', month: 'long' })}. ${c.dech ? 'Cette semaine, les séries sont divisées par deux.' : 'L’isométrie relie les blocs de force.'}`}</p><div class="row">${!c ? '<button class="btn" data-c="go">Lancer le cycle</button>' : `${c.fini && c.b < 4 ? `<button class="btn" data-c="suite">Passer au bloc ${BLOCS[c.b + 1][1]}</button>` : ''}<button class="pill" data-c="go">Recommencer aujourd’hui</button><button class="pill" data-c="stop">Arrêter</button>`}</div>`; }

/* ---------- vers le corps 3D ---------- */
const lvl = f => f <= 0 ? -.1 : .05 + f * 1.68, bodyOf = s => ({ lv: lvl(s.ring[0]), m: s.m, rim: s.ring[1], slp: s.ring[3], all: s.done === 4 ? 1 : 0 });
function scene(s) { if (!window.Gym) return; const d = dayOf(sel), x = d.x ?? [], week = DAYS.map((n, i) => { const id = plus(wk, i - 6), q = score(dayOf(id)); return { ...bodyOf(q), n: id === today ? 'Auj.' : maj(jour(id, { weekday: 'short' })).replace('.', ''), t: id > today ? '' : `${q.done} sur 4`, sel: id === sel, off: id > today }; });
 const M = parMuscle(x), faits = MU.map((n, i) => ({ i, n, a: x.filter(e => e.m[0] === i) })).filter(t => t.a.length && !d.rest), tags = faits.map(({ i, n, a }) => ({ i, n, t: `${a.reduce((v, e) => v + e.d, 0)} sur ${a.reduce((v, e) => v + e.t, 0)}`, on: s.m[i] >= 1 })), l = load(cur().w);
 Gym.set({ view, ...bodyOf(s), ring: s.ring, back: view === 'train' && !!back, focus, fk, warm: (view === 'today' || view === 'train') && s.done === 4, tags, tk: view === 'train' ? JSON.stringify(tags) : JSON.stringify(week.map(w => [w.n, w.t, w.sel])), week, lift: { key: l + 'kg', list: l, unit: 'kg' } }); }

/* ---------- actions ---------- */
const on = (q, f, e = 'click') => $(q).addEventListener(e, f), tap = (q, f) => on(q, e => { const b = e.target.closest('button'); b && !b.disabled && f(b.dataset, b); });
on('#prev', () => { sel = plus(sel, -1); draw(); }); on('#next', () => { if (sel < today) sel = plus(sel, 1); draw(); }); on('#goalbtn', () => sheet('goals')); on('#partager', () => sheet('partage')); on('#ro-s', () => sheet('sleep')); on('#shx', () => sheet()); on('#veil', () => sheet());
addEventListener('keydown', e => { if (!gopen) return; if (e.key === 'Escape') sheet(); if (e.key === 'Tab') { const f = $$('#sheet button:not(:disabled),#sheet input,#sheet a'), a = document.activeElement; if (e.shiftKey ? a === f[0] : a === f.at(-1)) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } } });
async function copier() { let ok = false; try { await navigator.clipboard.writeText(LIEN); ok = true; } catch (e) { const a = document.createElement('textarea'); a.value = LIEN; a.style.cssText = 'position:fixed;opacity:0'; $('#sheet').append(a); a.select(); try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); } $('#msg').textContent = ok ? 'Lien copié, colle-le dans WhatsApp.' : 'La copie n’a pas marché ici.'; }
tap('#sheet', b => { const d = dayOf(sel), modX = f => { const x = structuredClone(d.x); f(x[ouvert], x); put({ x }); };
 if (b.add) return ajoute(b.add); if (b.neuf) return ajoute(q.trim().slice(0, 40), [+b.neuf]);
 switch (b.g) { case undefined: return; case 'ok': return sheet(); case 'demo': sheet(); return swap(); case 'copier': return copier(); case 'envoyer': return navigator.share({ title: 'Planner Force', url: LIEN }).catch(e => { if (e.name !== 'AbortError') copier(); });
  case 'sport': return save('goals', { ...cfg(), sport: b.v }); case 'son': return save('goals', { ...cfg(), son: cfg().son ? 0 : 1 });
  case 'kg': { const kg = cl(cfg().kg + +b.s, 30, 200); return save('goals', { ...cfg(), kg, p: cl(rn(1.8 * kg / 5) * 5, 40, 300) }); }
  case 'xr': return modX(e => e.r = cl((e.r ?? obDe(d).r) + +b.s, 1, 50)); case 'xk': return modX(e => e.kg = cl((chargeDe(e, d) || 0) + +b.s, 0, 400)); case 'xdel': { const i = ouvert; sheet(); return put({ x: d.x.filter((_, k) => k !== i) }); } }
 const G = GOALS.find(q => q[0] === b.g); save('goals', { ...cfg(), [b.g]: cl(cfg()[b.g] + +b.s, G[4], G[5]) }); });
on('#sheet', e => { if (e.target.id === 'sleep') put({ s: +e.target.value }); if (e.target.id === 'chq') { q = e.target.value; liste(); } }, 'input');
on('#wadd', () => put({ w: Math.min(30, (dayOf(sel).w ?? 0) + 1) })); on('#wsub', () => put({ w: Math.max(0, (dayOf(sel).w ?? 0) - 1) }));
tap('#plans', b => { if (b.p !== 'Repos') return choisir(b.p); look(null); stopRepos(); put({ rest: !dayOf(sel).rest }); });
tap('#obs', b => { const d = dayOf(sel), c = cycle(sel), s = OBJECTIFS[b.ob].s, t = c?.dech && !c.fini ? Math.ceil(s / 2) : s; D.dernier = { ob: b.ob }; put({ ob: b.ob, x: (d.x ?? []).map(({ kg, r, ...e }) => ({ ...e, t: Math.max(t, e.d) })) }); });
tap('#ex', b => { if (b.o) { ouvert = +b.o; look(dayOf(sel).x[ouvert]); return sheet('exo'); } const d = dayOf(sel), x = structuredClone(d.x ?? []); if (b.more) { x[+b.more].t++; return put({ x }); } if (!b.x) return;
 const e = x[+b.x], avant = e.d; e.d = e.d === +b.k ? +b.k - 1 : +b.k; if (focus !== e.m[0]) look(e); put({ x, rest: false }); if (e.d > avant && sel === today) x.every(e => e.d >= e.t) ? stopRepos() : repos(obDe(d).rep); });
on('#ajout', () => { q = ''; sheet('choix'); }); on('#turn', () => { back = back ? 0 : 1; focus = null; fk++; draw(); }); on('#rx', stopRepos); on('#rplus', () => { fin += 3e4; duree = Math.max(duree, fin - Date.now()); majRepos(); });
tap('#fmode', b => { fm = b.m; draw(); }); tap('#meals', b => { meal = +b.me; draw(); }); tap('#cats', b => { cat = +b.ca; draw(); });
const addFood = f => { const F = structuredClone(dayOf(sel).f ?? []), h = F.find(q => q.n === f.n && q.m === f.m && q.p === f.p && q.c === f.c && q.f === f.f); h ? h.q++ : F.push({ ...f, q: 1 }); put({ f: F }); };
tap('#foods', b => { const f = FOODS[+b.f]; addFood({ n: f[0], p: f[2], c: f[3], f: f[4], k: f[5], m: meal }); }); tap('#eaten', b => { if (!b.fx) return; const F = structuredClone(dayOf(sel).f); --F[+b.fx].q || F.splice(+b.fx, 1); put({ f: F }); });
const num = q => cl(parseFloat($(q).value.replace(',', '.')) || 0, 0, 300); on('#own', e => { e.preventDefault(); const n = $('#on').value.trim(); if (!n) return $('#on').focus(); addFood({ n, p: num('#op'), c: num('#oc'), f: num('#of'), k: cat, m: meal }); ['#on', '#op', '#oc', '#of'].forEach(q => $(q).value = ''); }, 'submit');
on('#pt', e => e.target.dataset.c && save('plan', { ...D.plan, ['c' + e.target.dataset.c]: e.target.value }), 'input'); const shop = i => save('shop', { i });
on('#addshop', e => { e.preventDefault(); const n = $('#sh').value.trim(); if (!n) return; $('#sh').value = ''; shop([...(D.shop?.i ?? []), { n, d: false }]); }, 'submit'); tap('#shop', b => b.sx && shop(D.shop.i.filter((_, i) => i !== +b.sx))); on('#shop', e => e.target.dataset.sc && shop(D.shop.i.map((q, i) => i === +e.target.dataset.sc ? { ...q, d: e.target.checked } : q)), 'change');
const setLift = o => save('lifts', { ...L(), [lift]: { ...cur(), ...o } }); tap('#lifts', b => { lift = b.l; cheer = ''; draw(); }); tap('#ladj', b => { cheer = ''; setLift({ w: cl(cur().w + +b.w, BARRE, 400) }); }); tap('#lpct', b => { cheer = ''; setLift({ w: +b.pc }); });
on('#rm', () => { reps = Math.max(1, reps - 1); draw(); }); on('#rp', () => { reps = Math.min(30, reps + 1); draw(); });
on('#lsave', () => { const c = cur(), b = best(lift), n = rm1(c.w, reps); cheer = b && n > b + .05 ? `Nouveau record : 1RM estimée ${fr(n)} kg, +${fr(n - b)}.` : `Noté : ${fr(c.w, 2)} kg × ${reps}.`; setLift({ h: [{ d: sel, w: c.w, r: reps }, ...c.h].slice(0, 80) }); });
on('#wprev', () => { wk = plus(wk, -7); draw(); }); on('#wnext', () => { if (wk < today) wk = plus(wk, 7); draw(); });
tap('#wcyc', b => { const c = D.cycle, B = c ?? { b: 0, ratio: 3 }; if (b.b) return save('cycle', { ...B, deb: c?.deb ?? '9999-01-01', b: +b.b }); if (b.r) return save('cycle', { ...B, deb: c?.deb ?? '9999-01-01', ratio: +b.r }); if (b.c === 'stop') return save('cycle', { ...B, deb: '9999-01-01' }); save('cycle', { ...B, b: b.c === 'suite' ? B.b + 1 : B.b, deb: today }); });
on('#labels', e => { const b = e.target.closest('[data-d]'); if (!b) return; const i = plus(wk, +b.dataset.d - 6); if (i <= today) { sel = i; location.hash = 'today'; } });

/* ---------- exemple ---------- */
function sample() { const N = { goals: { ...DEF, kg: 78, p: 140 }, cycle: { b: 0, ratio: 3, deb: plus(today, -9) } }, q = (n, m, k = 1) => { const f = FOODS.find(f => f[0] === n); return { n, p: f[2], c: f[3], f: f[4], k: f[5], m, q: k }; };
 const wo = (p, fini) => (PLANS[p].x ?? SPORTS.Football.prev).map((n, i) => { const t = OBJECTIFS[PLANS[p].ob[0]].s; return { n, m: exo(n)[1], t, d: fini ? t : i < 2 ? t : 0 }; });
 const plein = [q('Flocons d’avoine', 0), q('Yaourt grec 0 %', 0), q('Fraises', 0), q('Blanc de poulet', 1, 2), q('Riz blanc', 1), q('Brocoli', 1), q('Saumon', 2), q('Patate douce', 2), q('Poivron', 2), q('Banane', 3)];
 const suite = ['Jambes', 'Prévention', 'Poussée', 0, 'Tirage', 'Jambes', 0];
 for (let k = 1; k <= 13; k++) { const p = suite[k % 7], bof = k === 5 || k === 9; N['d-' + plus(today, -k)] = { w: bof ? 5 : 8, s: bof ? 6 : [8, 8.5, 8][k % 3], f: bof ? plein.slice(0, 5) : plein.concat(k % 2 ? [q('Whey', 3)] : [q('Lentilles', 2)]), ...(p ? { pl: p, ob: PLANS[p].ob[0], x: wo(p, !bof) } : { rest: true }) }; }
 N['d-' + today] = { w: 5, s: 8, f: [q('Flocons d’avoine', 0), q('Œufs', 0), q('Banane', 0), q('Blanc de poulet', 1, 2), q('Riz blanc', 1), q('Brocoli', 1)], pl: 'Jambes', ob: 'hyp', x: wo('Jambes').map((e, i) => ({ ...e, d: [4, 2, 0, 0][i] })) };
 const hist = (a, s, n, r = 5) => Array.from({ length: n }, (_, i) => ({ d: plus(today, -i * 5 - 2), w: a - s * i, r })); N.lifts = { Squat: { w: 110, h: hist(110, 5, 6) }, 'Développé couché': { w: 82.5, h: hist(82.5, 2.5, 6) }, 'Soulevé de terre': { w: 140, h: hist(140, 5, 5) }, 'Hip thrust': { w: 130, h: hist(130, 10, 4, 8) } };
 N.plan = { c00: 'Avoine et yaourt', c01: 'Poulet, riz, brocoli', c02: 'Saumon, patate douce', c10: 'Œufs et pain', c11: 'Salade de lentilles', c12: 'Tofu et légumes' }; N.shop = { i: ['Blanc de poulet', 'Yaourt grec', 'Brocoli', 'Patates douces'].map((n, i) => ({ n, d: i < 2 })) }; return N; }
const swap = () => { rush(); if (demo) { D = real; demo = false; } else { real = D; D = sample(); demo = true; } sel = wk = today; look(null); cheer = ''; stopRepos(); scrollTo(0, 0); draw(); };

/* ---------- navigation et démarrage ---------- */
const go = () => { const v = location.hash.slice(1); if (['today', 'train', 'food', 'lift', 'week'].includes(v) && v !== view) { view = v; cheer = ''; if (gopen) { gopen = ''; document.body.classList.remove('open'); } if (v === 'train') look(null); scrollTo(0, 0); } draw(); };
addEventListener('hashchange', go); addEventListener('gym', draw); addEventListener('resize', () => draw()); addEventListener('pagehide', rush);
document.addEventListener('visibilitychange', () => { if (document.hidden) return rush(); const n = iso(new Date()); if (n !== today) { if (sel === today) sel = n; if (wk === today) wk = n; today = n; draw(); } });
D = lire(); go();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
