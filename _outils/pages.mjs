// Fabrique les pages du site, le plan du site et robots.txt :  node _outils/pages.mjs
import fs from 'node:fs';
import { PAGES } from './contenu.mjs';
const S = 'https://facileat.eu', R = new URL('../', import.meta.url), jour = process.env.JOUR || new Date().toISOString().slice(0, 10);
const e = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), lien = u => PAGES.find(p => p.u === u) || (() => { throw Error('page inconnue ' + u); })();
const LOGO = '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="#ffd447"/><circle cx="15" cy="15" r="9.5" fill="#fff"/><path d="M9.5 15.5l4 4 7.5-8.5" fill="none" stroke="#d42f18" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const GROUPES = [['Applications', PAGES.slice(0, 8)], ['Outils gratuits', PAGES.slice(8, 10)], ['Par métier', PAGES.slice(10)]];
export const pied = `<footer><div>${GROUPES.map(([n, L]) => `<nav aria-label="${n}"><b>${n}</b>${L.map(p => `<a href="/${p.u}/">${p.menu}</a>`).join('')}</nav>`).join('')}<nav aria-label="Facil’eat"><b>Facil’eat</b><a href="/">Accueil</a><a href="/#prix">Prix</a><a href="/#questions">Questions</a><a href="/mentions-legales/">Mentions légales</a></nav><p>Facil’eat est en préparation. Ce site présente une version de démonstration. Photos d’illustration : Unsplash.</p></div></footer>`;
for (const p of PAGES) {
  const url = `${S}/${p.u}/`, image = p.img ? `${S}/photos/${p.img}.webp` : `${S}/commun/partage.png`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: p.t, description: p.d, inLanguage: 'fr-FR', isPartOf: { '@id': S + '/#site' }, publisher: { '@id': S + '/#marque' }, dateModified: jour },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: S + '/' }, { '@type': 'ListItem', position: 2, name: p.menu, item: url }] },
    { '@type': 'FAQPage', mainEntity: p.q.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ...(p.outil ? [{ '@type': 'WebApplication', name: p.menu, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Navigateur web', inLanguage: 'fr-FR', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } }] : []) ] };
  const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(p.t)} | Facil’eat</title>
<meta name="description" content="${e(p.d)}">
<link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#3b1233">
<meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="Facil’eat"><meta property="og:type" content="website"><meta property="og:title" content="${e(p.t)}"><meta property="og:description" content="${e(p.d)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${S}/commun/partage.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/app/icone-192.png"><link rel="apple-touch-icon" href="/app/icone-180.png"><link rel="preload" href="/commun/gabarito.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/commun/pages.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script></head>
<body><a class="saut" href="#contenu">Aller au contenu</a><header class="top"><a class="lg" href="/">${LOGO}Facil’eat</a><a class="cache" href="/logiciel-gestion-restaurant/">Applications</a><a class="cache" href="/calcul-marge-restaurant/">Calculateur</a><a class="cache" href="/#prix">Prix</a><a class="b" href="/app/#creer">Essayer</a></header>
<main id="contenu"><section class="hero${p.img ? '' : ' seul'}"><div><div><p class="fil"><a href="/">Accueil</a> › ${p.menu}</p><h1>${p.h}</h1><p>${p.i}</p>${p.outil ? '' : '<div class="row"><a class="b ci" href="/app/#creer">Essayer la démonstration</a></div>'}</div>${p.img ? `<img src="/photos/${p.img}-m.webp" srcset="/photos/${p.img}-m.webp 700w, /photos/${p.img}.webp ${/^(j|hero)/.test(p.img) ? (p.img === 'hero' ? 1400 : 1200) : 1000}w" sizes="(max-width:760px) 92vw, 500px" alt="${e(p.alt)}" width="800" height="600" fetchpriority="high">` : ''}</div></section>
<div class="txt">${p.c}
<h2>Questions fréquentes</h2>${p.q.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
<div class="bloc"><h2>Voyez par vous-même</h2><p>La démonstration de Facil’eat est gratuite, sans e-mail ni carte bancaire. L’app est en préparation : à l’ouverture, 2 mois gratuits, puis 10 € HT par mois et par établissement pour les 200 premiers.</p><div class="row"><a class="b" href="/app/#creer">Essayer la démonstration</a><a class="b li" href="/#prix">Voir le prix</a></div></div>
<h2>À lire aussi</h2><ul class="voir">${p.v.map(lien).map(x => `<li><a href="/${x.u}/">${x.menu}</a></li>`).join('')}</ul></div></main>
${pied}${p.outil ? `<script src="/commun/${p.outil}.js" defer></script>` : ''}</body></html>
`;
  fs.mkdirSync(new URL(p.u + '/', R), { recursive: true }); fs.writeFileSync(new URL(p.u + '/index.html', R), html);
}
fs.writeFileSync(new URL('sitemap.xml', R), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...PAGES.map(p => p.u + '/')].map(u => `<url><loc>${S}/${u}</loc><lastmod>${jour}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(new URL('robots.txt', R), `User-agent: *\nAllow: /\n\nSitemap: ${S}/sitemap.xml\n`);
// L'accueil : liens vers toutes les pages, entre deux repères.
const F = new URL('index.html', R); let h = fs.readFileSync(F, 'utf8'); const bloc = `<!--pages--><nav class="pgs" aria-label="Toutes les pages">${GROUPES.map(([n, L]) => `<div><b>${n}</b>${L.map(p => `<a href="${p.u}/">${p.menu}</a>`).join('')}</div>`).join('')}</nav><!--/pages-->`;
h = /<!--pages-->/.test(h) ? h.replace(/<!--pages-->[\s\S]*?<!--\/pages-->/, () => bloc) : h.replace('<footer><div class="w">', () => '<footer><div class="w">' + bloc); fs.writeFileSync(F, h);
for (const p of PAGES) { const n = p.t.length + 12; if (n > 72) console.log('titre long', n, p.u); if (p.d.length > 165) console.log('description longue', p.d.length, p.u); }
console.log(PAGES.length + ' pages');
