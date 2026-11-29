const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(read('config.js'), sandbox);
const config = sandbox.window.CONFIG;
const products = JSON.parse(read('data/products.json')).map((product) => ({ ...product, images: productImages(product) }));
const selection = config.selection.map((slug) => products.find((product) => product.slug === slug));
const template = read('produit.html');
const productPath = (product) => `/produits/${product.slug}/`;
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => entities[character]);
const price = (product) => `${product.prix.toLocaleString('fr-FR')} $ US`;

function productImages(product) {
  if (product.images?.length) return product.images;
  if (!product.dossier) return [];
  return [1, 2, 3, 4, 5].map((number) => ['webp', 'jpg', 'png']
    .map((format) => `${product.dossier}/${number}.${format}`)
    .find((file) => fs.existsSync(path.join(root, file)))).filter(Boolean);
}

function renderProduct(product) {
  const title = `${product.nom} à Kinshasa | ${config.nom}`;
  const description = `${product.description} Prix indicatif : ${price(product)}. Disponibilité sur WhatsApp.`;
  const canonical = config.siteUrl + productPath(product);
  const whatsapp = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Bonjour, je suis intéressée par ${product.nom} (réf. ${product.id}).`)}`;
  const details = [
    ['Référence', product.id], ['Type', product.type], ['Matière', product.matiere], ['Texture', product.texture],
    ['Longueur', product.longueur && `${product.longueur} pouces`], ['Couleur', product.couleur], ['Densité', product.densite && `${product.densite} %`]
  ].filter(([, value]) => value);
  const photos = product.images?.length
    ? product.images.map((source) => `<img src="/${escape(source)}" alt="${escape(product.nom)}" width="600" height="800" loading="lazy">`).join('')
    : '<div class="note"><strong>Photo non disponible</strong><p>Demandez un visuel du modèle sur WhatsApp avant de commander.</p></div>';
  const body = `<div class="product-media">${photos}</div><div><h1>${escape(product.nom)}</h1><p class="prix">${escape(price(product))} <span class="meta">prix indicatif</span></p><p>${escape(product.description)}</p><dl class="product-details">${details.map(([label, value]) => `<div><dt>${label}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl><p>La boutique confirme le prix, la disponibilité et le délai sur WhatsApp. <a href="/livraison-paiement.html">Voir les tarifs de livraison et le retrait à Kintambo.</a></p><div id="product-options"></div><p id="er" class="err" role="alert"></p><div class="row"><a class="btn wa" id="wa" href="${escape(whatsapp)}" target="_blank" rel="noopener">Commander sur WhatsApp</a><button type="button" class="btn or" id="add" hidden>Ajouter au panier</button></div></div>`;
  return template
    .replace('<meta name="robots" content="noindex">', config.selection.includes(product.slug) ? '' : '<meta name="robots" content="noindex">')
    .replaceAll(`${config.siteUrl}/produit.html`, canonical)
    .replaceAll('Fiche produit | BONZENGA', () => escape(title))
    .replaceAll("Détails, tailles et prix de nos perruques et produits d'entretien. Commande sur WhatsApp.", () => escape(description))
    .replace(/\b(href|src|data-base)="(?!\/|#|[a-z]+:)([^"]+)"/gi, '$1="/$2"')
    .replace('<span id="crumb-nom"></span>', () => `<span id="crumb-nom">${escape(product.nom)}</span>`)
    .replace(/<div class="fiche" id="fiche">.*?<\/div><h2>Produits similaires/, () => `<div class="fiche" id="fiche" data-product="${escape(product.slug)}">${body}</div><h2 hidden id="similaires-titre">Produits similaires`);
}

function renderSitemap() {
  const pages = ['/', '/boutique.html', '/a-propos.html', '/guide-achat.html', '/entretien.html', '/faq.html', '/contact.html', '/livraison-paiement.html', '/retours.html'];
  const locations = [...pages, ...selection.map(productPath)].map((url) => `  <url><loc>${escape(config.siteUrl + url)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.join('\n')}\n</urlset>\n`;
}

function selectionLinks() {
  return selection.map((product) => `<li><a href="${productPath(product)}">${escape(product.nom)}</a></li>`).join('');
}

function publish(output) {
  if (selection.includes(undefined) || new Set(products.map((product) => product.slug)).size !== products.length || products.some((product) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug))) {
    throw new Error('Le catalogue contient des références invalides.');
  }
  fs.mkdirSync(output, { recursive: true });
  for (const directory of ['blog', 'css', 'data', 'images', 'js']) {
    fs.cpSync(path.join(root, directory), path.join(output, directory), { recursive: true });
  }
  fs.writeFileSync(path.join(output, 'data', 'products.json'), JSON.stringify(products));
  for (const name of ['config.js', 'manifest.json', 'robots.txt', ...fs.readdirSync(root).filter((file) => file.endsWith('.html'))]) {
    let content = read(name);
    if (name === 'index.html') content = content.replace('<div class="grid g4" id="phares"></div>', `<div class="grid g4" id="phares"><ul>${selectionLinks()}</ul></div>`);
    if (name === 'boutique.html') content = content.replace('<div id="selection-boutique"></div>', `<nav aria-label="Modèles à découvrir"><ul class="product-links">${selectionLinks()}</ul></nav>`);
    fs.writeFileSync(path.join(output, name), content);
  }
  fs.writeFileSync(path.join(output, 'sitemap.xml'), renderSitemap());
  for (const product of products) {
    const directory = path.join(output, 'produits', product.slug);
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, 'index.html'), renderProduct(product));
  }
}

if (require.main === module) {
  const output = path.join(root, 'dist');
  fs.rmSync(output, { recursive: true, force: true });
  publish(output);
}

module.exports = { renderProduct, renderSitemap, publish };
