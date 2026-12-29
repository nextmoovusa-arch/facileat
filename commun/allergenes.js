// Tableau d'allergènes : reste dans le navigateur de la personne.
const A = ['Gluten', 'Crustacés', 'Œufs', 'Poissons', 'Arachides', 'Soja', 'Lait', 'Fruits à coque', 'Céleri', 'Moutarde', 'Sésame', 'Sulfites', 'Lupin', 'Mollusques'], T = document.querySelector('#plats'), CLE = 'facileat-allergenes';
document.querySelector('#tetes').innerHTML = '<th scope="col">Plat</th>' + A.map(a => `<th scope="col">${a}</th>`).join('');
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify([...T.rows].map(r => [r.querySelector('[type=text]').value, [...r.querySelectorAll('[type=checkbox]')].map(c => +c.checked)]))); } catch { /* navigation privée */ } };
function ligne(nom = '', c = []) {
  const r = T.insertRow(); r.innerHTML = '<td><input type="text" aria-label="Nom du plat" autocomplete="off"></td>' + A.map(a => `<td><input type="checkbox" aria-label="${a}"></td>`).join('');
  r.querySelector('[type=text]').value = nom; r.querySelectorAll('[type=checkbox]').forEach((x, i) => x.checked = !!c[i]); return r;
}
let D = []; try { D = JSON.parse(localStorage.getItem(CLE)) || []; } catch { D = []; }
D.length ? D.forEach(d => ligne(...d)) : [1, 2, 3].forEach(() => ligne());
T.addEventListener('input', garder); document.querySelector('#plus').onclick = () => { ligne().querySelector('input').focus(); garder(); }; document.querySelector('#imprimer').onclick = () => print();
document.querySelector('#vider').onclick = () => { if (confirm('Effacer tout le tableau ?')) { T.innerHTML = ''; ligne(); garder(); } };
