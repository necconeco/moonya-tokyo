// 月星座ごとの12ページを作る：node tools/build-sign-pages.js
// 中身は script.js の zodiacSigns（診断結果と同じ文章）と tools/sign-pages.json（ページ用に足した文章）から作る。
// 文章を直したら、このスクリプトを動かしなおして moon/ と sitemap.xml を作りなおす。
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const pick = (re) => { const m = src.match(re); if (!m) throw new Error('script.js から読めません: ' + re); return m[0]; };
const data = new Function(
  pick(/const zodiacSigns = \[[\s\S]*?\n\];/) + '\n' +
  pick(/const INK = [^\n]*/) + '\n' +
  pick(/function moonPhasePath[\s\S]*?\n}/) + '\n' +
  pick(/function moonPhaseSvg[\s\S]*?\n}/) + '\n' +
  pick(/const ZODIAC_GLYPHS = \{[\s\S]*?\n\};/) + '\n' +
  pick(/function glyphSvg[\s\S]*?\n}/) + '\n' +
  'return { zodiacSigns, moonPhaseSvg, glyphSvg };'
)();
const extra = JSON.parse(fs.readFileSync(path.join(__dirname, 'sign-pages.json'), 'utf8'));
const SITE = 'https://moonya.tokyo';
const today = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const signs = data.zodiacSigns.map((z, i) => {
  const e = extra.find(x => x.name === z.name);
  if (!e) throw new Error('sign-pages.json にありません: ' + z.name);
  return { ...z, ...e, index: i };
});

const GA = `  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-LHPDLNTX6K"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-LHPDLNTX6K');
  </script>`;

function page(s) {
  const url = `${SITE}/moon/${s.slug}/`;
  const title = `月星座｜${s.name}　素の自分と、心が疲れたときの回復法｜moonya`;
  const desc = `月星座が${s.name}の人は「${s.catch}」。安心できるもの、心が疲れたときの回復法、本音がこぼれるサイン、疲れのサインを、やさしいことばでまとめました。`;
  const prev = signs[(s.index + 11) % 12];
  const next = signs[(s.index + 1) % 12];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: `月星座｜${s.name}`, description: desc, inLanguage: 'ja', url, image: `${SITE}/assets/ogp.png`, dateModified: today, publisher: { '@type': 'Organization', name: 'moonya', url: SITE + '/' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: '月星座診断', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: `月星座｜${s.name}`, item: url }
      ] }
    ]
  };
  return `<!DOCTYPE html>
<html lang="ja">
<head>
${GA}
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${esc(`月星座｜${s.name}｜moonya`)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/assets/ogp.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#F2E5E5">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/moon/sign.css">
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="sign-page">
  <header class="sign-top">
    <a href="/" class="sign-logo"><img src="/assets/logo.png" alt="moonya" width="1338" height="220"></a>
    <nav class="crumbs" aria-label="現在地"><a href="/">月星座診断</a><span aria-hidden="true">›</span><span>月星座｜${s.name}</span></nav>
  </header>

  <main>
    <section class="sign-hero">
      <div class="sign-moon" aria-hidden="true">${data.moonPhaseSvg((s.index + 0.5) / 12, 72, 1.2)}</div>
      <p class="sign-glyph" aria-hidden="true">${data.glyphSvg(s.name, 30)}</p>
      <h1><span class="sign-label">月星座</span>${s.name}</h1>
      <p class="sign-catch">${esc(s.catch)}</p>
      <span class="rule" aria-hidden="true"></span>
      <p class="sign-desc">${esc(s.description)}</p>
    </section>

    <section class="sign-topics" aria-label="${s.name}の月星座の特徴">
      <div class="topic"><h2 class="topic-title">安心できるもの</h2><p class="topic-body">${esc(s.comfort)}</p></div>
      <div class="topic"><h2 class="topic-title">心が疲れたときの回復法</h2><p class="topic-body">${esc(s.recovery)}</p></div>
      <div class="topic"><h2 class="topic-title">本音がこぼれるサイン</h2><p class="topic-body">${esc(s.honne)}</p></div>
      <div class="topic"><h2 class="topic-title">疲れがたまっているサイン</h2><p class="topic-body">${esc(s.stress)}</p></div>
    </section>

    <section class="sign-read">
      <h2 class="section-title">人とのあいだで</h2>
      <p>${esc(s.relation)}</p>
    </section>

    <section class="sign-read">
      <h2 class="section-title">自分の機嫌の取り方</h2>
      <ul class="tips">${s.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="kotoba-lead">疲れているときに、かけてほしいことば</p>
      <p class="kotoba">${esc(s.kotoba)}</p>
    </section>

    <section class="sign-cta">
      <h2 class="section-title">あなたの月星座は？</h2>
      <p>月は約2.5日で星座を移るので、同じ太陽星座でも、月星座は人によってちがいます。生年月日と出生時間から、無料で調べられます。</p>
      <a href="/#diagnose" class="submit-btn sign-btn">月星座を調べる</a>
      <p class="sign-sub">診断のあとに、太陽星座と月星座を合わせた「太陽×月」の無料鑑定もLINEで受け取れます。</p>
    </section>

    <nav class="sign-others" aria-label="ほかの月星座">
      <div class="pager">
        <a href="/moon/${prev.slug}/">‹ 月星座｜${prev.name}</a>
        <a href="/moon/${next.slug}/">月星座｜${next.name} ›</a>
      </div>
      <ul class="sign-grid">${signs.map(o => `<li><a href="/moon/${o.slug}/"${o.slug === s.slug ? ' aria-current="page"' : ''}>${data.glyphSvg(o.name, 32)}<span>${o.name}</span></a></li>`).join('')}</ul>
    </nav>
  </main>

  <footer>
    <a href="/"><img src="/assets/logo.png" alt="moonya" class="logo-small" width="1338" height="220"></a>
    <nav class="footer-links" aria-label="moonyaのSNS">
      <a href="https://www.instagram.com/moo.n.nya/" target="_blank" rel="noopener">Instagram</a>
      <a href="https://www.threads.net/@moo.n.nya" target="_blank" rel="noopener">Threads</a>
      <a href="https://line.me/R/ti/p/@878zgfzr" target="_blank" rel="noopener">LINE</a>
    </nav>
    <small>© 2026 moonya</small>
  </footer>
</body>
</html>
`;
}

for (const s of signs) {
  const dir = path.join(root, 'moon', s.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(s));
}

const urls = [`${SITE}/`, ...signs.map(s => `${SITE}/moon/${s.slug}/`)];
fs.writeFileSync(path.join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n`).join('') +
  `</urlset>\n`);

console.log('作りました:', signs.map(s => 'moon/' + s.slug).join(', '));
