// Calculateur de marge : tout se passe dans la page, rien n'est envoyé.
const $ = s => document.querySelector(s), L = $('#ings'), nb = v => { const n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : null; };
const eur = n => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }), dec = (n, d = 1) => n.toLocaleString('fr-FR', { maximumFractionDigits: d });
const UN = { g: [1000, 'le kg'], cl: [100, 'le litre'], piece: [1, 'la pièce'] };
function ligne(nom = '', q = '', u = 'g', p = '') {
  const d = document.createElement('div'); d.className = 'ing';
  d.innerHTML = '<label>Ingrédient<input class="n" type="text" autocomplete="off"></label><label>Quantité<input class="q" type="text" inputmode="decimal"></label><label>Unité<select class="u"><option value="g">g</option><option value="cl">cl</option><option value="piece">pièce</option></select></label><label><span class="pl"></span><input class="p" type="text" inputmode="decimal"></label><button type="button" aria-label="Enlever cet ingrédient">×</button>';
  d.querySelector('.n').value = nom; d.querySelector('.q').value = q; d.querySelector('.u').value = u; d.querySelector('.p').value = p;
  d.querySelector('button').onclick = () => { if (L.children.length > 1) d.remove(); calcul(); }; L.append(d); return d;
}
function calcul() {
  let total = 0, manque = 0;
  for (const d of L.children) {
    const [k, t] = UN[d.querySelector('.u').value]; d.querySelector('.pl').textContent = 'Prix HT, ' + t;
    const q = nb(d.querySelector('.q').value), p = nb(d.querySelector('.p').value);
    if (q === null || p === null) { if (d.querySelector('.n').value || q !== null || p !== null) manque++; } else total += q / k * p;
  }
  const parts = nb($('#parts').value), perte = nb($('#perte').value) ?? 0, ttc = nb($('#prix').value), tva = +$('#tva').value, but = nb($('#but').value);
  const cout = parts > 0 && perte < 100 ? total / (1 - perte / 100) / parts : null, ht = ttc > 0 ? ttc / (1 + tva / 100) : null, m = (id, v) => { $(id).textContent = v; };
  m('#r-cout', cout ? eur(cout) : '–'); m('#r-ht', ht ? eur(ht) : '–'); m('#r-marge', cout && ht ? eur(ht - cout) : '–'); m('#r-pct', cout && ht ? dec(cout / ht * 100) + ' %' : '–'); m('#r-coef', cout && ht ? dec(ht / cout, 2) : '–');
  m('#r-conseil', cout && but > 0 && but <= 100 ? eur(cout / (but / 100) * (1 + tva / 100)) : '–');
  m('#avis', manque ? 'Coût incomplet : il manque une quantité ou un prix sur ' + manque + (manque > 1 ? ' lignes.' : ' ligne.') : cout && ht && ht < cout ? 'Attention : à ce prix, le plat est vendu moins cher que ses ingrédients.' : '');
}
ligne('Bœuf haché', '150', 'g', '12'); ligne('Pain', '1', 'piece', '0,45'); ligne('Fromage', '30', 'g', '11'); ligne('Frites', '200', 'g', '2,50');
$('#plus').onclick = () => ligne().querySelector('input').focus(); document.querySelector('#outil').addEventListener('input', calcul); $('#plus').addEventListener('click', calcul); calcul();
