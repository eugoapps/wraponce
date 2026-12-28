// Opens the page in the reader's own language, unless they chose English with ?en. Nothing is stored.
const pages = [...document.querySelectorAll('link[rel=alternate][hreflang]')].filter((l) => l.hreflang !== 'x-default');
const find = (tag) => pages.find((l) => l.hreflang.toLowerCase() === tag) ?? pages.find((l) => l.hreflang.split('-')[0].toLowerCase() === tag.split('-')[0]);
const best = navigator.languages.map((tag) => find(tag.toLowerCase())).find(Boolean);
if (best && best.hreflang !== 'en' && location.search !== '?en') location.replace(new URL(best.href).pathname + location.hash);
