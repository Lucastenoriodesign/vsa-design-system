// Mapa do Google (Maps JavaScript API) com o estilo do Mesaí.
// Liga sozinho quando MESAI_CONFIG.googleMapsKey estiver preenchida; sem chave, o app usa o mapa antigo (Leaflet).
// A chave do mapa é pública por natureza: proteja-a no Google Cloud restringindo aos sites do Mesaí.
var GMAPS = (function () {
  var LOAD = null, MAP = null, MINI = null, PINS = [], EU = null, INFO = null;
  function key() { return (window.MESAI_CONFIG && MESAI_CONFIG.googleMapsKey) || ''; }
  function on() { return !!key(); }

  // Paleta da marca: fundo creme, ruas brancas, água azul suave, textos marrons; sem pontos comerciais do Google
  // (os lugares do Mesaí são os únicos destaques).
  var STYLE = [
    { elementType: 'geometry', stylers: [{ color: '#f6f1e9' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#6b5a4e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#fffaf3' }, { weight: 3 }] },
    { featureType: 'administrative', elementType: 'geometry', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative.neighborhood', elementType: 'labels.text.fill', stylers: [{ color: '#8f7b6c' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'poi.park', stylers: [{ visibility: 'on' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#dcebd6' }] },
    { featureType: 'poi.park', elementType: 'labels', stylers: [{ visibility: 'off' }] },
    { featureType: 'poi.school', stylers: [{ visibility: 'on' }] },
    { featureType: 'poi.school', elementType: 'geometry', stylers: [{ color: '#ece4d6' }] },
    { featureType: 'poi.school', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
    { featureType: 'road', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { featureType: 'road.arterial', elementType: 'geometry', stylers: [{ color: '#fffdf9' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#f7dcc9' }] },
    { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#eab99a' }] },
    { featureType: 'road.local', elementType: 'labels.text.fill', stylers: [{ color: '#9a887a' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'landscape.man_made', elementType: 'geometry', stylers: [{ color: '#efe8dd' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#bfdbe6' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#5d8394' }] }
  ];

  function load() {
    if (window.google && google.maps && google.maps.Map) return Promise.resolve();
    if (LOAD) return LOAD;
    LOAD = new Promise(function (ok, no) {
      window.__mesaiGmapsOk = function () { ok(); };
      var s = document.createElement('script');
      s.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(key()) + '&v=weekly&loading=async&language=pt-BR&region=BR&callback=__mesaiGmapsOk';
      s.async = true;
      s.onerror = function () { LOAD = null; no(new Error('google maps')); };
      document.head.appendChild(s);
    });
    return LOAD;
  }

  // Marcador em HTML (pin com logo ou grupo), desenhado por cima do mapa.
  function Pin(pos, html, cls, z, onTap) {
    this.pos = pos; this.html = html; this.cls = cls; this.z = z || 1; this.onTap = onTap;
  }
  function defPin() {
    Pin.prototype = new google.maps.OverlayView();
    Pin.prototype.onAdd = function () {
      var d = this.div = document.createElement('button');
      d.type = 'button'; d.className = 'gpin ' + this.cls; d.innerHTML = this.html; d.style.zIndex = this.z;
      var self = this;
      d.addEventListener('click', function (e) { e.stopPropagation(); self.onTap(self); });
      this.getPanes().overlayMouseTarget.appendChild(d);
    };
    Pin.prototype.draw = function () {
      var p = this.getProjection().fromLatLngToDivPixel(this.pos);
      if (p && this.div) { this.div.style.left = p.x + 'px'; this.div.style.top = p.y + 'px'; }
    };
    Pin.prototype.onRemove = function () { if (this.div) { this.div.remove(); this.div = null; } };
  }

  function baseOpts(extra) {
    var o = {
      styles: STYLE, disableDefaultUI: true, clickableIcons: false, gestureHandling: 'greedy',
      zoomControl: true, zoomControlOptions: { position: google.maps.ControlPosition.RIGHT_TOP },
      backgroundColor: '#f6f1e9', minZoom: 12, maxZoom: 20
    };
    for (var k in extra) o[k] = extra[k];
    return o;
  }

  // groups: [{ll:[lat,lng], pinHtml, pinCls, z, popup}], me: {lat,lng} ou null, focus: lista de [lat,lng] para enquadrar
  function render(el, groups, me, focus) {
    return load().then(function () {
      if (!Pin.prototype.onAdd) defPin();
      if (!MAP || MAP.getDiv() !== el) {
        MAP = new google.maps.Map(el, baseOpts({ center: { lat: -9.555, lng: -35.75 }, zoom: 14 }));
        INFO = new google.maps.InfoWindow({ maxWidth: 290 });
        MAP.addListener('click', function () { INFO.close(); });
      }
      PINS.forEach(function (p) { p.setMap(null); }); PINS = [];
      groups.forEach(function (g) {
        var pos = new google.maps.LatLng(g.ll[0], g.ll[1]);
        var pin = new Pin(pos, g.pinHtml, g.pinCls, g.z, function () {
          INFO.setContent(g.popup); INFO.setOptions({ pixelOffset: new google.maps.Size(0, -48) }); INFO.setPosition(pos); INFO.open({ map: MAP });
        });
        pin.setMap(MAP); PINS.push(pin);
      });
      if (EU) { EU.setMap(null); EU = null; }
      if (me) {
        EU = new google.maps.Marker({
          position: { lat: me.lat, lng: me.lng }, map: MAP, title: 'Você está aqui', zIndex: 999,
          icon: { path: google.maps.SymbolPath.CIRCLE, scale: 8, fillColor: '#2f80ed', fillOpacity: 1, strokeColor: '#fff', strokeWeight: 3 }
        });
      }
      var pts = focus && focus.length ? focus : groups.map(function (g) { return g.ll; });
      if (pts.length === 1) { MAP.setCenter({ lat: pts[0][0], lng: pts[0][1] }); MAP.setZoom(16); }
      else if (pts.length) {
        var b = new google.maps.LatLngBounds();
        pts.forEach(function (l) { b.extend({ lat: l[0], lng: l[1] }); });
        MAP.fitBounds(b, { top: 70, left: 40, right: 90, bottom: 40 });
        google.maps.event.addListenerOnce(MAP, 'idle', function () { if (MAP.getZoom() > 17) MAP.setZoom(17); });
      }
    });
  }

  // Mapa pequeno da tela do lugar
  function mini(el, p, pinHtml, pinCls) {
    return load().then(function () {
      if (!Pin.prototype.onAdd) defPin();
      MINI = new google.maps.Map(el, baseOpts({ center: { lat: p.lat, lng: p.lng }, zoom: 16, gestureHandling: 'none', zoomControl: false, keyboardShortcuts: false }));
      new Pin(new google.maps.LatLng(p.lat, p.lng), pinHtml, pinCls, 1, function () {}).setMap(MINI);
    });
  }

  return { on: on, load: load, render: render, mini: mini };
})();
