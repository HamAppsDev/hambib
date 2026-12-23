// "Grab citation" bookmark — readable source.
// Click it on an article page: it copies that page's own citation metadata
// (the tags publishers add for Google Scholar, Zotero and link previews) so you
// can paste it into Citation Card's URL bar. It reads only the current page,
// runs only when clicked, and sends nothing anywhere.
(() => {
  const d = document;
  const wanted = /^(citation_|og:|article:|dc\.|dcterms\.|prism\.|author$|byl$|date$|pubdate$|publish-date$|parsely-|sailthru\.|twitter:title$|application-name$)/i;
  let h = [...d.querySelectorAll('meta')]
    .filter(m => wanted.test(m.getAttribute('name') || m.getAttribute('property') || ''))
    .map(m => m.outerHTML).join('');
  d.querySelectorAll('script[type="application/ld+json"]').forEach(s => {
    if (h.length < 60000) h += '<script type="application/ld+json">' + s.textContent + '</scr' + 'ipt>';
  });
  const t = d.querySelector('time[datetime]');
  if (t) h += '<time datetime="' + t.getAttribute('datetime').replace(/"/g, '') + '"></time>';
  h += '<title>' + d.title.replace(/</g, '') + '</title>';
  const s = 'CITE:' + JSON.stringify({ u: location.href, h });
  navigator.clipboard.writeText(s).then(
    () => alert('Citation data copied. Paste it into Citation Card and press Cite.'),
    () => prompt('Copy this, then paste it into Citation Card:', s)
  );
})();
