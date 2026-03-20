// ============================================================
// MOG Vastgoed — Map Module (Leaflet)
// ============================================================

let mainMap = null;
let analyseMap = null;
let commMap = null;
let streetLayer, satelliteLayer;
let propertyLayers = [];
let analyseInitialized = false;
let commMapInitialized = false;

function initMainMap() {
  if (mainMap) return;

  mainMap = L.map('map', {
    center: [52.3676, 4.9041],
    zoom: 14,
    zoomControl: false
  });

  // Street layer (default)
  streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19
  }).addTo(mainMap);

  // Satellite layer
  satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri',
    maxZoom: 19
  });

  // Zoom controls (right side)
  L.control.zoom({ position: 'topright' }).addTo(mainMap);

  // Add property polygons
  addPropertyPolygons();

  // Layer toggle
  document.getElementById('layer-street').addEventListener('click', function () {
    mainMap.removeLayer(satelliteLayer);
    mainMap.addLayer(streetLayer);
    document.getElementById('layer-street').classList.add('active');
    document.getElementById('layer-satellite').classList.remove('active');
  });

  document.getElementById('layer-satellite').addEventListener('click', function () {
    mainMap.removeLayer(streetLayer);
    mainMap.addLayer(satelliteLayer);
    document.getElementById('layer-satellite').classList.add('active');
    document.getElementById('layer-street').classList.remove('active');
  });

  // Search input
  document.getElementById('map-search-input').addEventListener('input', function (e) {
    const q = e.target.value.toLowerCase();
    if (q.length < 2) return;
    const match = properties.find(p =>
      p.address.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.postcode.toLowerCase().includes(q)
    );
    if (match) {
      mainMap.flyTo([match.lat, match.lng], 16, { duration: 0.8 });
    }
  });

  // Filter by type
  document.getElementById('map-filter-type').addEventListener('change', function (e) {
    const filterType = e.target.value;
    propertyLayers.forEach(item => {
      if (filterType === 'all' || item.property.gebruiksdoel === filterType) {
        item.layer.setStyle({ opacity: 1, fillOpacity: 0.25 });
      } else {
        item.layer.setStyle({ opacity: 0.15, fillOpacity: 0.05 });
      }
    });
  });

  // Ensure map renders properly
  setTimeout(() => mainMap.invalidateSize(), 100);
}

function addPropertyPolygons() {
  properties.forEach(prop => {
    const statusInfo = STATUSES[prop.status] || STATUSES.onbekend;
    const size = getPolygonSize(prop.oppervlak_object);

    // Create a rectangle polygon around the property coordinates
    const offset = size;
    const bounds = [
      [prop.lat - offset * 0.6, prop.lng - offset * 0.8],
      [prop.lat - offset * 0.6, prop.lng + offset * 0.8],
      [prop.lat + offset * 0.6, prop.lng + offset * 0.8],
      [prop.lat + offset * 0.6, prop.lng - offset * 0.8]
    ];

    // Add slight randomization to make it look like real building footprints
    const jitter = offset * 0.15;
    const polygon = L.polygon(bounds.map(coord => [
      coord[0] + (Math.random() - 0.5) * jitter,
      coord[1] + (Math.random() - 0.5) * jitter
    ]), {
      color: statusInfo.border,
      weight: 2,
      fillColor: statusInfo.border,
      fillOpacity: 0.25,
      opacity: 1
    }).addTo(mainMap);

    // Popup on hover
    polygon.bindPopup(`
      <div class="map-popup">
        <div class="map-popup-address">${prop.address}</div>
        <div class="map-popup-city">${prop.postcode} ${prop.city}</div>
        <div class="map-popup-details">
          <span>${prop.gebruiksdoel}</span>
          <span>${formatNumber(prop.oppervlak_object)} m²</span>
        </div>
      </div>
    `, { closeButton: false, offset: [0, -5] });

    polygon.on('mouseover', function () {
      this.setStyle({ weight: 3, fillOpacity: 0.4 });
      this.openPopup();
    });
    polygon.on('mouseout', function () {
      this.setStyle({ weight: 2, fillOpacity: 0.25 });
      this.closePopup();
    });

    // Click to open panel
    polygon.on('click', function () {
      openPropertyPanel(prop);
    });

    propertyLayers.push({ layer: polygon, property: prop });
  });
}

function getPolygonSize(sqm) {
  if (sqm > 10000) return 0.0012;
  if (sqm > 5000) return 0.0008;
  if (sqm > 1000) return 0.0005;
  if (sqm > 200) return 0.0003;
  return 0.00015;
}

function flyToProperty(prop) {
  if (mainMap) {
    mainMap.flyTo([prop.lat, prop.lng], 16, { duration: 0.8 });
  }
}

function initAnalyseMap() {
  if (analyseInitialized) {
    setTimeout(() => analyseMap.invalidateSize(), 100);
    return;
  }

  analyseMap = L.map('analyse-map', {
    center: [52.3500, 4.9000],
    zoom: 15,
    zoomControl: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19
  }).addTo(analyseMap);

  // Add zoning overlays (colored polygons)
  // Yellow zones — residential
  const residentialZones = [
    [[52.3510, 4.8960], [52.3510, 4.9020], [52.3480, 4.9020], [52.3480, 4.8960]],
    [[52.3530, 4.8980], [52.3530, 4.9040], [52.3510, 4.9040], [52.3510, 4.8980]],
    [[52.3480, 4.9020], [52.3480, 4.9070], [52.3460, 4.9070], [52.3460, 4.9020]],
    [[52.3500, 4.8930], [52.3500, 4.8970], [52.3485, 4.8970], [52.3485, 4.8930]],
    [[52.3545, 4.8950], [52.3545, 4.9000], [52.3530, 4.9000], [52.3530, 4.8950]]
  ];

  residentialZones.forEach(zone => {
    L.polygon(zone, {
      color: '#EAB308',
      weight: 1,
      fillColor: '#FDE68A',
      fillOpacity: 0.4
    }).addTo(analyseMap);
  });

  // Green zones — commercial/mixed
  const commercialZones = [
    [[52.3470, 4.8980], [52.3470, 4.9020], [52.3455, 4.9020], [52.3455, 4.8980]],
    [[52.3520, 4.9030], [52.3520, 4.9060], [52.3505, 4.9060], [52.3505, 4.9030]]
  ];

  commercialZones.forEach(zone => {
    L.polygon(zone, {
      color: '#22C55E',
      weight: 1,
      fillColor: '#86EFAC',
      fillOpacity: 0.35
    }).addTo(analyseMap);
  });

  // Blue zones — social/community
  const socialZones = [
    [[52.3490, 4.9040], [52.3490, 4.9070], [52.3478, 4.9070], [52.3478, 4.9040]]
  ];

  socialZones.forEach(zone => {
    L.polygon(zone, {
      color: '#3B82F6',
      weight: 1,
      fillColor: '#93C5FD',
      fillOpacity: 0.35
    }).addTo(analyseMap);
  });

  // Marker for selected location
  L.marker([52.3480, 4.9020], {
    icon: L.divIcon({
      className: 'analyse-marker',
      html: '<div style="width:12px;height:12px;background:#EF4444;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,0.3)"></div>',
      iconSize: [12, 12],
      iconAnchor: [6, 6]
    })
  }).addTo(analyseMap);

  analyseInitialized = true;
  setTimeout(() => analyseMap.invalidateSize(), 100);
}

function initCommMap() {
  if (commMapInitialized) {
    setTimeout(() => commMap.invalidateSize(), 100);
    return;
  }

  commMap = L.map('comm-map', {
    center: [52.3676, 4.9041],
    zoom: 14,
    zoomControl: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 19
  }).addTo(commMap);

  // Add some markers for recent calls
  recentCalls.forEach(call => {
    const prop = properties.find(p => call.property.includes(p.city) && call.property.includes(p.address.split(' ')[0]));
    if (prop) {
      L.circleMarker([prop.lat, prop.lng], {
        radius: 8,
        fillColor: call.outcome === 'Beantwoord' ? '#22C55E' : call.outcome === 'Voicemail' ? '#F59E0B' : '#EF4444',
        color: '#fff',
        weight: 2,
        fillOpacity: 0.8
      }).addTo(commMap).bindPopup(`<div class="map-popup"><div class="map-popup-address">${call.name}</div><div class="map-popup-city">${call.property}</div></div>`);
    }
  });

  commMapInitialized = true;
  setTimeout(() => commMap.invalidateSize(), 100);
}

function invalidateMaps() {
  if (mainMap) setTimeout(() => mainMap.invalidateSize(), 50);
  if (analyseMap) setTimeout(() => analyseMap.invalidateSize(), 50);
  if (commMap) setTimeout(() => commMap.invalidateSize(), 50);
}
