// Map of the five sites. Leaflet is vendored; tiles come from OpenStreetMap.
(function () {
  var el = document.getElementById('sitemap');
  var data = window.OA_MAP;
  if (!el || !data) return;
  if (typeof L === 'undefined') { el.style.display = 'none'; return; }

  var map = L.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  var pts = [];
  function pin(label, color, cls) {
    return L.divIcon({
      className: 'pinwrap',
      html: '<span class="pin ' + (cls || '') + '" style="--accent:' + (color || '#17191c') + '">' + label + '</span>',
      iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14]
    });
  }
  data.sites.forEach(function (s) {
    pts.push(s.c);
    L.marker(s.c, { icon: pin(s.n, s.color), title: s.name, alt: s.name })
      .addTo(map)
      .bindPopup('<b>' + s.name + '</b>' + s.sub + '<br><a href="' + s.href + '">Open the site page</a>');
  });
  data.venues.forEach(function (v) {
    pts.push(v.c);
    L.marker(v.c, { icon: pin(v.n, '#17191c', 'venue'), title: v.name, alt: v.name })
      .addTo(map)
      .bindPopup('<b>' + v.name + '</b>' + v.sub);
  });
  map.fitBounds(pts, { padding: [36, 36] });
  // Wheel zoom only after the map has been clicked, so the page still scrolls.
  map.on('click', function () { map.scrollWheelZoom.enable(); });
  map.on('mouseout', function () { map.scrollWheelZoom.disable(); });
})();
