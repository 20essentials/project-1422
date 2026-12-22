import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();

const readJson = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));
const readText = (path) => readFileSync(join(root, path), 'utf8');

const walk = (dir) => {
  const entries = readdirSync(dir);
  return entries.flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
};

const home = readJson('src/content/pages/home.json');
const chrome = readJson('src/content/chrome/main.json');

test('contenido solo en italiano', () => {
  assert.equal('locale' in home, false);
  assert.equal('locale' in chrome, false);
  assert.equal(chrome.htmlLang, 'it');
  assert.equal(existsSync(join(root, 'src/content/pages/it')), false);
  assert.equal(existsSync(join(root, 'src/content/chrome/it.json')), false);
  assert.equal(existsSync(join(root, 'src/pages/it')), false);
  assert.equal('localeSwitch' in chrome.header, false);
});

test('contenido italiano completo del rediseño', () => {
  assert.equal(home.title, 'Orbita Studio — Design e tecnologia per il digitale');
  assert.equal(
    home.hero.titleHtml,
    '<span class="text-outline">IDEE</span><br />CHE <br /> ORBITANO',
  );
  assert.match(home.hero.descriptionHtml, /Progettiamo <strong>esperienze digitali<\/strong>/);
  assert.match(home.manifesto.html, /Intrecciamo strategia/);
  assert.equal(home.agency.title, 'STUDIO');
  assert.equal(home.solution.title, 'SOLUZIONI');
  assert.equal(home.expertise.marqueeHtml, 'Design e <span class="text-outline">Tecnologia</span>');
  assert.equal(home.expertise.categories.length, 4);
  assert.equal(home.expertise.categories[0].items[0], 'Posizionamento');
  assert.equal(
    home.team.titleHtml,
    'IL NOSTRO<br><span class="text-outline">MODO</span><br>LAVORARE',
  );
  assert.deepEqual(
    home.teamRows.map((row) => row.members.length),
    [4, 4, 5],
  );
  assert.deepEqual(
    home.teamRows.map((row) => row.duration),
    [32, 35, 30],
  );
  assert.deepEqual(
    home.teamRows.map((row) => row.reverse),
    [false, true, false],
  );
  assert.equal(home.contacts.eyebrow, 'scrivici:');
  assert.equal(home.contacts.email, 'info@orbita.studio');
  assert.equal(home.contacts.href, 'mailto:info@orbita.studio');
  assert.equal(chrome.header.contact.label, 'Contattaci');
  assert.equal(chrome.footer.copyright, '© 2026 Orbita Studio — Milano');
  assert.equal(chrome.loader.brand, 'ORBITA');
});

test('navegación italiana sin selector de idioma', () => {
  assert.deepEqual(
    chrome.header.menu.map((item) => item.label),
    ['Home', 'Studio', 'Soluzioni', 'Team'],
  );
  assert.deepEqual(
    chrome.header.menu.map((item) => item.href),
    ['#home', '#agency', '#solution', '#team'],
  );
  assert.equal(chrome.header.logoHref, '/');
  const header = readText('src/components/header.astro');
  assert.match(header, /header\.contact\.label/);
  assert.equal(header.includes('localeSwitch'), false);
  assert.equal(header.includes('> En <'), false);
});

test('rutas: inicio en raíz, sin redirección, 404 propio', () => {
  assert.equal(existsSync(join(root, 'src/pages/index.astro')), true);
  assert.equal(existsSync(join(root, 'src/pages/404.astro')), true);
  assert.equal(existsSync(join(root, 'src/pages/it')), false);
  const config = readText('astro.config.mjs');
  assert.equal(config.includes('redirects'), false);
  assert.equal(config.includes('sitemap'), false);
  assert.equal(config.includes('site:'), false);
  assert.match(readText('src/layouts/base.astro'), /lang=\{chrome\.htmlLang\}/);
  assert.equal(readText('src/layouts/base.astro').includes('hreflang'), false);
});

test('assets locales y sin terceros del original', () => {
  const assets = [
    'public/assets/favicon.svg',
    'public/assets/linkedin-in.svg',
    'public/assets/cursor-glow.png',
    'public/assets/fonts/montserrat-latin-wght-normal.woff2',
    'public/assets/fonts/montserrat-latin-ext-wght-normal.woff2',
    'public/assets/fonts/oswald-latin-wght-normal.woff2',
    'public/assets/fonts/oswald-latin-ext-wght-normal.woff2',
    'public/assets/models/rocket_v2.gltf',
    'public/assets/models/satellite_v2.gltf',
    'public/assets/models/terra.gltf',
    'public/assets/models/astronauta_v5.gltf',
  ];
  assets.forEach((asset) => assert.equal(existsSync(join(root, asset)), true, asset));

  const srcFiles = walk(join(root, 'src')).filter(
    (file) => !file.startsWith(join(root, 'src', 'tests')),
  );
  const forbidden = [
    'googletagmanager.com',
    'cdn.cookie-script.com',
    'form.jotform.com',
  ];
  srcFiles.forEach((file) => {
    const rel = relative(root, file).replaceAll('\\', '/');
    const text = readFileSync(file, 'utf8');
    forbidden.forEach((token) => {
      assert.equal(text.includes(token), false, `${rel} contiene ${token}`);
    });
  });
});

test('sin banner de consentimiento ni analytics', () => {
  assert.equal(existsSync(join(root, 'src/components/consent-banner.tsx')), false);
  assert.equal(existsSync(join(root, 'src/shared/consent.ts')), false);
  assert.equal(existsSync(join(root, 'src/shared/analytics.ts')), false);
  assert.equal(readText('src/layouts/base.astro').includes('ConsentBanner'), false);
  assert.equal(readText('src/scripts/main.ts').includes('trackEvent'), false);
});

test('animaciones con reduced motion y limpieza', () => {
  const main = readText('src/scripts/main.ts');
  const scene = readText('src/scripts/scene.ts');
  const css = readText('src/styles/global.css');
  assert.match(main, /prefersReducedMotion\(\)/);
  assert.match(main, /pagehide/);
  assert.match(main, /Lenis/);
  assert.match(main, /ScrollTrigger/);
  assert.match(main, /SplitText/);
  assert.match(scene, /MeshSurfaceSampler/);
  assert.match(scene, /OrbitControls/);
  assert.match(scene, /EffectComposer/);
  assert.match(scene, /cursor-glow\.png/);
  assert.match(scene, /30000/);
  assert.match(scene, /15000/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test('convenciones: exports nombrados y kebab-case en src', () => {
  const sourceFiles = walk(join(root, 'src'));
  const kebab = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9]+)+$/;
  sourceFiles.forEach((file) => {
    const rel = relative(join(root, 'src'), file).replaceAll('\\', '/');
    const name = rel.split('/').pop() ?? '';
    assert.match(name, kebab, `archivo no kebab-case: ${rel}`);
  });

  const codeFiles = sourceFiles.filter(
    (file) => /\.(?:ts|tsx|mjs)$/.test(file) && !file.includes(`${join('src', 'tests')}`),
  );
  codeFiles.forEach((file) => {
    const rel = relative(root, file).replaceAll('\\', '/');
    const text = readFileSync(file, 'utf8');
    assert.equal(/export\s+default\b/.test(text), false, `export default en ${rel}`);
  });
});

test('sin SEO ni OpenGraph', () => {
  const base = readText('src/layouts/base.astro');
  assert.equal(base.includes('<title>{title}</title>'), true);
  ['og:', 'name="description"', 'rel="canonical"', 'name="robots"', 'noindex', 'seo'].forEach(
    (token) => {
      assert.equal(base.includes(token), false, `base.astro contiene ${token}`);
    },
  );
  const schema = readText('src/content.config.ts');
  assert.equal(schema.includes('seo'), false);
  assert.equal(schema.includes('ogLocale'), false);
  assert.equal('seo' in home, false);
  assert.equal('ogLocale' in chrome, false);
  assert.equal(readText('src/pages/index.astro').includes('seo='), false);
  assert.equal(readText('src/pages/404.astro').includes('seo'), false);
  assert.equal(readText('src/pages/index.astro').includes('title={page.title}'), true);
  assert.equal(
    readText('src/pages/404.astro').includes('title="Pagina non trovata - Orbita Studio"'),
    true,
  );
  ['cover.png', 'cover.webp', 'cover.avif'].forEach((file) => {
    assert.equal(existsSync(join(root, 'public/assets', file)), false, file);
  });
});

test('sin robots, sitemap ni urls inventadas', () => {
  assert.equal(existsSync(join(root, 'public/robots.txt')), false);
  assert.equal(existsSync(join(root, '.env.example')), false);
  assert.equal(readText('src/layouts/base.astro').includes('sitemap'), false);
  const pkg = readJson('package.json');
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  assert.equal('@astrojs/sitemap' in deps, false);
  const srcFiles = walk(join(root, 'src')).filter(
    (file) => !file.startsWith(join(root, 'src', 'tests')),
  );
  srcFiles.forEach((file) => {
    const rel = relative(root, file).replaceAll('\\', '/');
    const text = readFileSync(file, 'utf8');
    assert.equal(text.includes('https://orbita.studio'), false, `${rel} contiene orbita.studio`);
    assert.equal(text.includes('sitemap-index.xml'), false, `${rel} contiene sitemap-index.xml`);
  });
});
