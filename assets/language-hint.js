// Says when the page is there in the reader's own language too. It never leads anywhere by itself, and nothing is stored.
(() => {
  const pages = [...document.querySelectorAll('link[rel=alternate][hreflang]')].filter((l) => l.hreflang !== 'x-default');
  const find = (tag) => pages.find((l) => l.hreflang.toLowerCase() === tag) ?? pages.find((l) => l.hreflang.split('-')[0].toLowerCase() === tag.split('-')[0]);
  const best = navigator.languages.map((tag) => find(tag.toLowerCase())).find(Boolean);
  if (!best || best.hreflang === document.documentElement.lang) return;
  // The page may be open at another address than the one in the head, so the link comes from the list of languages.
  const link = document.querySelector(`.languages a[hreflang="${best.hreflang}"]`), line = document.createElement('p');
  if (!link) return;
  line.className = 'hint';
  line.append(Object.assign(document.createElement('a'), { href: link.href, lang: best.hreflang, textContent: best.title }));
  document.querySelector('.bar').before(line);
})();
