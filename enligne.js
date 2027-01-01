/* Échanges avec la base en ligne (Firestore et Firebase Auth, par leurs adresses REST : aucune bibliothèque à charger).
   Athlète : lit son programme avec son code, envoie le début puis le rendu de sa séance. Coach : se connecte, publie les programmes, lit les rendus. */
const Ligne = (() => {
  const F = FIREBASE, actif = !!(F.apiKey && F.projectId), KC = 'planner-force-coach';
  const base = `${F.base ?? 'https://firestore.googleapis.com'}/v1/projects/${F.projectId}/databases/(default)/documents`, nom = `projects/${F.projectId}/databases/(default)/documents`;
  const auth = F.auth ? F.auth + '/identitytoolkit.googleapis.com' : 'https://identitytoolkit.googleapis.com', jeton = F.auth ? F.auth + '/securetoken.googleapis.com' : 'https://securetoken.googleapis.com';
  const erreur = (code, m) => Object.assign(new Error(m ?? code), { code });
  async function appel(url, o = {}, tok) {
    const ab = new AbortController(), t = setTimeout(() => ab.abort(), 12000); let r;
    try { r = await fetch(url, { ...o, signal: ab.signal, headers: { ...(o.body ? { 'Content-Type': o.form ? 'application/x-www-form-urlencoded' : 'application/json' } : {}), ...(tok ? { Authorization: 'Bearer ' + tok } : {}) } }); } catch (e) { throw erreur('reseau'); } finally { clearTimeout(t); }
    const j = await r.json().catch(() => ({})); if (!r.ok) throw erreur(r.status, j.error?.message ?? j[0]?.error?.message ?? String(r.status)); return j;
  }
  let co = null, tok = '', exp = 0; try { co = JSON.parse(localStorage.getItem(KC) || 'null'); } catch (e) {}
  const garde = v => { co = v; try { v ? localStorage.setItem(KC, JSON.stringify(v)) : localStorage.removeItem(KC); } catch (e) {} };
  async function cle() {
    if (!co) throw erreur('deconnecte'); if (tok && Date.now() < exp) return tok;
    try { const r = await appel(`${jeton}/v1/token?key=${F.apiKey}`, { method: 'POST', form: 1, body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(co.rt)}` }); tok = r.id_token; exp = Date.now() + (+r.expires_in - 120) * 1000; if (r.refresh_token !== co.rt) garde({ ...co, rt: r.refresh_token }); return tok; }
    catch (e) { if (e.code === 400 || e.code === 403) { garde(null); throw erreur('deconnecte'); } throw e; }
  }
  const lu = d => ({ id: d.name.split('/').pop(), recu: Date.parse(d.fields?.recu?.timestampValue ?? d.createTime), ts: d.fields?.recu?.timestampValue, contenu: d.fields?.contenu?.stringValue ?? '' });
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return {
    actif, get coach() { return co; },
    /* 8 signes tirés au hasard : environ 850 milliards de codes possibles */
    nouveauCode() { let s = ''; while (s.length < 8) { const [v] = crypto.getRandomValues(new Uint8Array(1)); if (v < 248) s += A[v % 31]; } return s; },
    async connexion(email, password) { const r = await appel(`${auth}/v1/accounts:signInWithPassword?key=${F.apiKey}`, { method: 'POST', body: JSON.stringify({ email, password, returnSecureToken: true }) }); tok = r.idToken; exp = Date.now() + (+r.expiresIn - 120) * 1000; garde({ rt: r.refreshToken, mail: r.email }); },
    deconnexion() { tok = ''; garde(null); },
    /* athlète */
    programme: async code => lu(await appel(`${base}/athletes/${code}?key=${F.apiKey}`)).contenu,
    envoyer: (code, quoi, id, contenu) => appel(`${base}:commit?key=${F.apiKey}`, { method: 'POST', body: JSON.stringify({ writes: [{ update: { name: `${nom}/athletes/${code}/${quoi}/${id}`, fields: { contenu: { stringValue: contenu } } }, updateTransforms: [{ fieldPath: 'recu', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false } }] }) }),
    /* coach */
    publier: async (code, contenu) => appel(`${base}/athletes/${code}`, { method: 'PATCH', body: JSON.stringify({ fields: { contenu: { stringValue: contenu } } }) }, await cle()),
    async rendus(code, depuis) { const q = { from: [{ collectionId: 'rendus' }], orderBy: [{ field: { fieldPath: 'recu' } }], limit: 100 }; if (depuis) q.where = { fieldFilter: { field: { fieldPath: 'recu' }, op: 'GREATER_THAN', value: { timestampValue: depuis } } };
      const r = await appel(`${base}/athletes/${code}:runQuery`, { method: 'POST', body: JSON.stringify({ structuredQuery: q }) }, await cle()); return r.filter(x => x.document).map(x => lu(x.document)); },
    async debut(code, id) { try { return lu(await appel(`${base}/athletes/${code}/debuts/${id}`, {}, await cle())); } catch (e) { if (e.code === 404) return null; throw e; } },
    async supprimer(code) { const t = await cle(); for (const s of ['debuts', 'rendus']) for (;;) { const r = await appel(`${base}/athletes/${code}/${s}?pageSize=100`, {}, t); if (!r.documents?.length) break; await Promise.all(r.documents.map(d => appel(`${base}/athletes/${code}/${s}/${d.name.split('/').pop()}`, { method: 'DELETE' }, t))); } await appel(`${base}/athletes/${code}`, { method: 'DELETE' }, t); }
  };
})();
