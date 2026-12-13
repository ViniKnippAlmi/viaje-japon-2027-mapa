// Icons by typology: type detection + SVG pins (glyphs drawn on a 24x24 grid, white on a coloured disc)
window.TRIP_ICONS = (() => {
  const W = 'fill="#fff"', S = 'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const G = {
    santuario: `<path ${W} d="M2 5.5c4 1 16 1 20 0v2.2c-4 .9-16 .9-20 0z"/><path ${W} d="M4.5 9.5h15v2h-15z"/><path ${W} d="M6.5 7.5h2V21h-2zM15.5 7.5h2V21h-2z"/>`,
    templo: `<path ${W} d="M12 2l8 4.5H4z"/><path ${W} d="M7 7.5h10v1.6H7z"/><path ${W} d="M3.5 12.5L12 10l8.5 2.5v1.5h-17z"/><path ${W} d="M8 15h8v1.6H8z"/><path ${W} d="M3 19.5l9-2.3 9 2.3V21H3z"/>`,
    castillo: `<path ${W} d="M4 21V10h2V7.5h2.2V10h2V7.5h3.6V10h2V7.5H18V10h2v11h-5.5v-5a2.5 2.5 0 0 0-5 0v5z"/><path ${W} d="M11 3h4l-1.3 1.6L15 6.2h-4z"/>`,
    museo: `<path ${W} d="M12 2.5l9.5 5v1.5h-19V7.5z"/><path ${W} d="M4.5 10.5h2.5v7.5H4.5zM10.75 10.5h2.5v7.5h-2.5zM17 10.5h2.5v7.5H17z"/><path ${W} d="M2.5 19.5h19V21h-19z"/>`,
    tienda: `<path ${W} d="M5 8h14l-1.2 13H6.2z"/><path ${S} d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>`,
    videojuegos: `<path ${W} d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.4a2.6 2.6 0 0 1-4.5 1L14.5 16h-5l-1.9 1.7a2.6 2.6 0 0 1-4.5-1l-.9-3.4A5 5 0 0 1 7 7z"/><path d="M6 11.5h3.5M7.75 9.75v3.5" stroke="#000" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/><circle cx="16" cy="10.6" r="1.1" fill="#000" fill-opacity=".55"/><circle cx="17.8" cy="12.6" r="1.1" fill="#000" fill-opacity=".55"/>`,
    maquetas: `<path ${W} d="M5 4h11a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M5.5 6.5h4v4h-4zM11.5 6.5h4v4h-4z" fill="#000" fill-opacity=".45"/><circle cx="7" cy="19.5" r="2" fill="#fff"/><circle cx="15" cy="19.5" r="2" fill="#fff"/>`,
    harrypotter: `<path ${W} d="M13.5 2L5 13.5h5.8L8.5 22 19 9.5h-6z"/>`,
    comida: `<path ${W} d="M2.5 11.5h19a9.5 8.5 0 0 1-19 0z"/><path ${S} d="M9 2.5l2.2 7.5M15.5 2.5L13.4 10"/>`,
    calle: `<path ${W} d="M9 2.5h6v2H9z"/><path ${W} d="M7.5 5.5h9a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3V8.5a3 3 0 0 1 3-3z"/><path d="M5 9.5h14M5 13.5h14" stroke="#000" stroke-opacity=".35" stroke-width="1.3"/><path ${W} d="M9 19h6v2.5H9z"/>`,
    motor: `<path ${W} d="M5.2 10.5L7 6h10l1.8 4.5H20a1.5 1.5 0 0 1 1.5 1.5v4.5H19v2h-3v-2H8v2H5v-2H2.5V12A1.5 1.5 0 0 1 4 10.5z"/><path d="M8 7.8h8l1 2.4H7z" fill="#000" fill-opacity=".45"/><circle cx="6.5" cy="13.5" r="1.3" fill="#000" fill-opacity=".55"/><circle cx="17.5" cy="13.5" r="1.3" fill="#000" fill-opacity=".55"/>`,
    mirador: `<path ${W} d="M11 1.5h2v4h-2z"/><path ${W} d="M9 6h6l-.6 3.5h-4.8z"/><path ${W} d="M10.3 10.5h3.4L17 22h-2.6l-1-3.5h-2.8l-1 3.5H7z"/>`,
    naturaleza: `<path ${W} d="M12 2l6.5 9H15l4.5 6.5h-15L9 11H5.5z"/><path ${W} d="M10.8 17h2.4v5h-2.4z"/>`,
    montana: `<path ${W} d="M1.5 21L9 8l3.2 4.4L14.5 9 22.5 21z"/><path d="M7.4 10.8L9 8l1.7 2.4-1 .9-.8-.7z" fill="#000" fill-opacity=".35"/>`,
    ocio: `<path ${W} d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8-5.2-4.6 6.9-.7z"/>`,
    estacion: `<path ${W} d="M7 2.5h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z"/><path d="M6.5 5.5h11v5h-11z" fill="#000" fill-opacity=".45"/><path ${S} d="M8 18l-2.5 3.5M16 18l2.5 3.5"/>`,
    bus: `<path ${W} d="M6 2.5h12a2 2 0 0 1 2 2V17a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 17V4.5a2 2 0 0 1 2-2z"/><path d="M6 5.5h12v5H6z" fill="#000" fill-opacity=".45"/><path ${W} d="M6 18h3v3H6zM15 18h3v3h-3z"/>`,
    hotel: `<path ${W} d="M2.5 4.5h2.5v9h-2.5zM19 13.5h2.5v7H19zM2.5 13.5h19v3.5h-19z"/><path ${W} d="M5 13.5V11a2 2 0 0 1 2-2h3.5v4.5zM11.5 9h7.5a2.5 2.5 0 0 1 2.5 2.5v2h-10z"/><path ${W} d="M2.5 17h2.5v3.5H2.5z"/>`,
  };
  const COLORS = {
    santuario: '#e23b2e', templo: '#c2410c', castillo: '#7c2d12', museo: '#0e7490', tienda: '#7c3aed', videojuegos: '#9333ea',
    maquetas: '#4f46e5', harrypotter: '#a16207', comida: '#ea580c', calle: '#db2777', motor: '#0f766e', mirador: '#0369a1',
    naturaleza: '#15803d', montana: '#4d7c0f', ocio: '#ca8a04', estacion: '#1d4ed8', bus: '#0284c7', hotel: '#16a34a',
  };
  const NAMES = {
    santuario: 'Santuarios', templo: 'Templos', castillo: 'Castillos y palacios', museo: 'Museos', tienda: 'Tiendas', videojuegos: 'Videojuegos y figuras',
    maquetas: 'Maquetas', harrypotter: 'Harry Potter', comida: 'Comida', calle: 'Calles y mercados', motor: 'Motor', mirador: 'Miradores',
    naturaleza: 'Parques y jardines', montana: 'Montaña y paisaje', ocio: 'Parques temáticos', estacion: 'Estaciones', bus: 'Bus', hotel: 'Hoteles',
  };
  const R = (re, t) => [re, t];
  const RULES = [
    R(/harry potter|wizarding/i, 'harrypotter'),
    R(/popondetta|tamtam|\bkato\b|\bimon\b|sakatsu|tamiya|tomica|minicar|ken box|make up aoyama|model garage|kids land/i, 'maquetas'),
    R(/universal|teamlab|fuji-q|uzumasa|spa world|kaiyukan|acuario|odaiba/i, 'ocio'),
    R(/tonkatsu|hunters bar|ceremonia del t|hozenji|omoide|tsuruhashi|toyosu|tsukiji/i, 'comida'),
    R(/pok[eé]mon|nintendo|super potato|den den|akihabara|nakano|lucua|parco|final fantasy|warhammer|hard off|hobby off|bookoff|mandarake|ikebukuro|nihonbashi|yodobashi|aeon/i, 'videojuegos'),
    R(/castillo|palacio|daigokuden/i, 'castillo'),
    R(/museo|museum|cup noodles|ghibli|samurai ninja/i, 'museo'),
    R(/suzuka|motegi|jdm|hiro car|daikoku/i, 'motor'),
    R(/shibuya crossing/i, 'calle'),
    R(/senso-ji|shitennoji/i, 'templo'),
    R(/sky|tower|torre|harukas|skytree|biwako terrace/i, 'mirador'),
    R(/mercado|kuromon|nishiki|shinsaibashi|tenjinbashi|teramachi|takeshita|chawanzaka|sannenzaka|higashimuki|naramachi|kurokabe|yanaka|gion|dotonbori|shinsekai|shibuya|sake/i, 'calle'),
    R(/santuario|taisha|jingu|jinja|shrine|fushimi inari|yasaka|toyosaki/i, 'santuario'),
    R(/-ji\b|-dera|templo|hozomon|byodo|sanjusangen|kurama|shosha|engy|ukimid|chikubu|nenbutsu/i, 'templo'),
    R(/fuji|chureito|owakudani|oshino|monte|hakone|kawaguchi|oishi|pirata/i, 'montana'),
    R(/parque|jard[ií]n|gyoen|k[oō]ko-en|isuien|shoseien|arashiyama|camino|cascada|lago|hachiman/i, 'naturaleza'),
    R(/lego|iwata/i, 'tienda'),
  ];
  function typeOf(p) {
    if (p.cat === 'hoteles') return 'hotel';
    const g = p.group || '';
    if (/^Harry Potter/.test(g)) return 'harrypotter';
    if (/^Maquetas/.test(g)) return 'maquetas';
    for (const [re, t] of RULES) if (re.test(p.name || '')) return t;
    if (p.cat === 'tiendas') return 'tienda';
    if (p.cat === 'restaurantes') return 'comida';
    if (p.cat === 'motor') return 'motor';
    return /santuario/i.test(g) ? 'santuario' : 'templo';
  }
  function svg(type, size = 34, ring = false) {
    const c = COLORS[type] || '#444', r = 15;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36"><defs><filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.4" flood-color="#000" flood-opacity=".6"/></filter></defs><circle cx="18" cy="18" r="${r}" fill="${c}" stroke="${ring ? '#facc15' : '#fff'}" stroke-width="${ring ? 3.2 : 2.6}" filter="url(#s)"/><g transform="translate(7.2 7.2) scale(.9)">${G[type] || ''}</g></svg>`;
  }
  const url = (type, size, ring) => 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg(type, size, ring));
  return { typeOf, svg, url, COLORS, NAMES, TYPES: Object.keys(G) };
})();
