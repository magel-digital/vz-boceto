// Letras para probar en el nombre. Lo usan tipos.html (la lista) y la web (?letra=clave&mayus=1&esp=1).
window.LETRAS = [
  { g: 'Sans finas y limpias', k: 'outfit', f: 'Outfit', w: 300, n: 'Redonda y geométrica. La que está puesta ahora.' },
  { g: 'Sans finas y limpias', k: 'jost', f: 'Jost', w: 300, n: 'Inspirada en Futura, la familia de Spotlight.' },
  { g: 'Sans finas y limpias', k: 'manrope', f: 'Manrope', w: 300, n: 'Moderna, algo más estrecha.' },
  { g: 'Sans finas y limpias', k: 'dmsans', f: 'DM Sans', w: 300, n: 'Neutra y suave, muy legible.' },
  { g: 'Sans finas y limpias', k: 'figtree', f: 'Figtree', w: 300, n: 'Amable, de curvas abiertas.' },
  { g: 'Sans finas y limpias', k: 'worksans', f: 'Work Sans', w: 300, n: 'Sobria, de aire editorial.' },
  { g: 'Sans finas y limpias', k: 'raleway', f: 'Raleway', w: 300, n: 'Elegante y fina, con la W cruzada.' },
  { g: 'Sans finas y limpias', k: 'montserrat', f: 'Montserrat', w: 300, n: 'Ancha y urbana, muy conocida.' },
  { g: 'Sans finas y limpias', k: 'lexend', f: 'Lexend', w: 300, n: 'Luminosa y abierta, cercana a elBulli.' },
  { g: 'Sans finas y limpias', k: 'urbanist', f: 'Urbanist', w: 300, n: 'Geométrica y compacta.' },
  { g: 'Sans con carácter', k: 'syne', f: 'Syne', w: 500, n: 'Cartel de cine de autor; la que se probó antes.' },
  { g: 'Sans con carácter', k: 'spacegrotesk', f: 'Space Grotesk', w: 400, n: 'Técnica y actual, con rasgos peculiares.' },
  { g: 'Sans con carácter', k: 'unbounded', f: 'Unbounded', w: 300, n: 'Muy ancha y moderna; ocupa mucho.' },
  { g: 'Sans con carácter', k: 'josefin', f: 'Josefin Sans', w: 300, n: 'Geométrica años 20, algo vintage.' },
  { g: 'Sans con carácter', k: 'poppins', f: 'Poppins', w: 300, n: 'Redonda y amable, muy de marca.' },
  { g: 'Sans con carácter', k: 'quicksand', f: 'Quicksand', w: 400, n: 'Puntas redondeadas, suave y cercana.' },
  { g: 'Serif elegantes', k: 'cormorant', f: 'Cormorant Garamond', w: 400, n: 'Clásica y refinada, de libro antiguo.' },
  { g: 'Serif elegantes', k: 'playfair', f: 'Playfair Display', w: 400, n: 'Contraste alto, de revista de moda.' },
  { g: 'Serif elegantes', k: 'ebgaramond', f: 'EB Garamond', w: 400, n: 'Garamond de toda la vida; literaria.' },
  { g: 'Serif elegantes', k: 'fraunces', f: 'Fraunces', w: 300, n: 'Serif con personalidad, cálida.' },
  { g: 'Serif elegantes', k: 'bodoni', f: 'Bodoni Moda', w: 400, n: 'Bodoni italiana: alta costura, muy contrastada.' },
  { g: 'Serif elegantes', k: 'dmserif', f: 'DM Serif Display', w: 400, n: 'Serif de titular, rotunda.' },
  { g: 'Altas y condensadas', k: 'oswald', f: 'Oswald', w: 300, n: 'Estrecha y alta, de cartel.' },
  { g: 'Altas y condensadas', k: 'bebas', f: 'Bebas Neue', w: 400, n: 'Solo mayúsculas; créditos de película.' },
  { g: 'Altas y condensadas', k: 'antonio', f: 'Antonio', w: 300, n: 'Condensada fina, muy elegante en grande.' },
  { g: 'Altas y condensadas', k: 'barlowcond', f: 'Barlow Condensed', w: 300, n: 'Condensada neutra, sin estridencias.' },
  { g: 'Romanas y de mayúsculas', k: 'cinzel', f: 'Cinzel', w: 400, n: 'Inscripción romana; solo mayúsculas.' },
  { g: 'Romanas y de mayúsculas', k: 'marcellus', f: 'Marcellus', w: 400, n: 'Romana suave, a medio camino con la sans.' },
  { g: 'Romanas y de mayúsculas', k: 'italiana', f: 'Italiana', w: 400, n: 'Fina y estilizada, de cartel italiano.' },
  { g: 'Romanas y de mayúsculas', k: 'tenor', f: 'Tenor Sans', w: 400, n: 'Sans de aire clásico, muy de teatro.' }
];

window.letraURL = function (l) {
  return 'https://fonts.googleapis.com/css2?family=' + l.f.replace(/ /g, '+') + ':wght@' + l.w + '&display=swap';
};

// En la web: aplica al nombre la letra pedida en la dirección.
(function () {
  var h1 = document.querySelector('.first h1');
  if (!h1) return;
  var q = new URLSearchParams(location.search);
  var l = window.LETRAS.find(function (x) { return x.k === q.get('letra'); });
  if (l && l.k !== 'outfit') {
    var link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = window.letraURL(l);
    document.head.appendChild(link);
    h1.style.fontFamily = '"' + l.f + '",var(--display)';
    h1.style.fontWeight = l.w;
  }
  if (q.get('mayus') === '1') { h1.style.textTransform = 'uppercase'; h1.style.fontSize = 'clamp(2.4rem,5.2vw,4.6rem)'; }
  if (q.get('esp') === '1') h1.style.letterSpacing = '.12em';
})();
