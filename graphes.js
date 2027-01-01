/* Graphiques de la page Progrès, en SVG. Une seule échelle par graphique. Toucher ou survoler : la valeur la plus proche s'écrit au-dessus. */
const Graphe = (() => {
  const W = 340, H = 168, G = 34, R = 12, T = 12, B = 24, f = v => Number(v).toLocaleString('fr-FR', { maximumFractionDigits: 1 }), e = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
  const pas = d => { const p = 10 ** Math.floor(Math.log10(d || 1)), q = d / p; return (q > 5 ? 10 : q > 2 ? 5 : q > 1 ? 2 : 1) * p; };
  const jj = (s, o = { day: 'numeric', month: 'short' }) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('fr-FR', o); }, ms = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  const cadre = (titre, pts, corps, table, leg = '') => `<div class="graph" data-pts="${e(JSON.stringify(pts))}">${leg}<p class="lu" aria-hidden="true">${pts.at(-1).t}</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(titre)}">${corps}<line class="mire" y1="${T}" y2="${H - B}" x1="-9" x2="-9"/></svg></div><details class="tab"><summary>Voir les chiffres</summary><table>${table}</table></details>`;
  return {
    /* S : [{ n, c: couleur, p: [[jour, valeur]] }], u : unité */
    lignes(titre, S, u) {
      const J = [...new Set(S.flatMap(s => s.p.map(p => p[0])))].sort(), V = S.flatMap(s => s.p.map(p => p[1])), d = Math.max(...V) - Math.min(...V) || Math.max(...V) * .2 || 1, st = pas(d / 2), lo = Math.max(0, Math.floor((Math.min(...V) - d * .1) / st) * st), hi = Math.ceil((Math.max(...V) + d * .1) / st) * st;
      const a = ms(J[0]), z = ms(J.at(-1)), x = j => a === z ? (G + W - R) / 2 : G + 8 + (ms(j) - a) / (z - a) * (W - R - G - 16), y = v => H - B - (v - lo) / (hi - lo) * (H - B - T);
      let g = ''; for (let v = lo; v <= hi + st / 9; v += st) g += `<line class="gr" x1="${G}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${G - 6}" y="${y(v) + 4}" text-anchor="end">${f(v)}</text>`;
      g += `<text x="${a === z ? x(J[0]) : G}" y="${H - 5}"${a === z ? ' text-anchor="middle"' : ''}>${jj(J[0])}</text>${a === z ? '' : `<text x="${W - R}" y="${H - 5}" text-anchor="end">${jj(J.at(-1))}</text>`}`;
      for (const s of S) { if (s.p.length > 1) g += `<polyline points="${s.p.map(p => `${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' ')}" style="stroke:${s.c}"/>`; g += s.p.map((p, i) => s.p.length < 13 || i === s.p.length - 1 ? `<circle cx="${x(p[0]).toFixed(1)}" cy="${y(p[1]).toFixed(1)}" r="4" style="fill:${s.c}"/>` : '').join(''); }
      const val = (s, j) => s.p.find(p => p[0] === j)?.[1], dit = j => `${jj(j)} : ${S.map(s => [s, val(s, j)]).filter(v => v[1] != null).map(([s, v]) => `${S.length > 1 ? s.n + ' ' : ''}${f(v)} ${u}`).join(', ')}`;
      return cadre(titre, J.map(j => ({ x: +x(j).toFixed(1), t: dit(j) })), g, `<tr><th>Date</th>${S.map(s => `<th>${e(s.n)} (${u})</th>`).join('')}</tr>` + J.slice().reverse().map(j => `<tr><td>${jj(j)}</td>${S.map(s => `<td>${val(s, j) == null ? '–' : f(val(s, j))}</td>`).join('')}</tr>`).join(''), S.length > 1 ? `<p class="leg">${S.map(s => `<span><i style="background:${s.c}"></i>${e(s.n)}</span>`).join('')}</p>` : '');
    },
    /* P : [[lundi, valeur]], bande : [bas, haut] */
    barres(titre, P, bande) {
      const hi = Math.max(24, Math.ceil(Math.max(...P.map(p => p[1])) / 6) * 6), y = v => H - B - v / hi * (H - B - T), l = (W - R - G) / P.length;
      let g = `<rect class="bande" x="${G}" width="${W - R - G}" y="${y(bande[1])}" height="${y(bande[0]) - y(bande[1])}"/>`; for (const v of [0, ...bande]) g += `<line class="gr" x1="${G}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${G - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
      P.forEach(([j, v], i) => { const X = G + l * i + l / 2, b = Math.min(22, l - 6), t = y(v), r = Math.min(4, H - B - t); if (v) g += `<path class="ba" d="M${X - b / 2} ${H - B}V${t + r}q0 ${-r} ${r} ${-r}H${X + b / 2 - r}q${r} 0 ${r} ${r}V${H - B}z"/>`; if (i === 0 || i === P.length - 1 || P.length > 5 && i === 4) g += `<text x="${X}" y="${H - 5}" text-anchor="middle">${jj(j, { day: 'numeric', month: 'numeric' })}</text>`; });
      const dit = ([j, v]) => `Semaine du ${jj(j)} : ${f(v)} ${v >= 2 ? 'séries' : 'série'}`; return cadre(titre, P.map((p, i) => ({ x: G + l * i + l / 2, t: dit(p) })), g, '<tr><th>Semaine du</th><th>Séries faites</th></tr>' + P.slice().reverse().map(([j, v]) => `<tr><td>${jj(j)}</td><td>${f(v)}</td></tr>`).join(''));
    },
    suit(ev) { const g = ev.target.closest?.('.graph'), s = g?.querySelector('svg'); if (!s || !ev.target.closest('svg')) return; const r = s.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * W, P = JSON.parse(g.dataset.pts), p = P.reduce((a, b) => Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a); g.querySelector('.lu').textContent = p.t; const m = s.querySelector('.mire'); m.setAttribute('x1', p.x); m.setAttribute('x2', p.x); }
  };
})();
