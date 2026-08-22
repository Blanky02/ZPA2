// ============================================================
//  GŁÓWNA LOGIKA APLIKACJI (ZIELONA, Z MAPĄ, ULUBIONYMI)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // ===== Elementy =====
  const homeView = document.getElementById('view-home');
  const scheduleView = document.getElementById('view-schedule');
  const mapView = document.getElementById('view-map');
  const aboutView = document.getElementById('view-about');

  const searchHome = document.getElementById('search-line-home');
  const allLinesContainer = document.getElementById('all-lines-container');
  const favoritesContainer = document.getElementById('favorites-container');

  const scheduleLineName = document.getElementById('schedule-line-name');
  const scheduleStopsList = document.getElementById('schedule-stops-list');
  const directionSelect = document.getElementById('direction-select');
  const backBtn = document.getElementById('back-to-home');
  const refreshBtn = document.getElementById('refresh-schedule');

  const navBtns = document.querySelectorAll('.nav-btn');
  const clockTime = document.getElementById('current-time');
  const clockDate = document.getElementById('current-date');

  // ===== Stan =====
  let currentLineId = null;
  let currentDirectionIndex = 0;
  let favorites = JSON.parse(localStorage.getItem('bus_favorites')) || [];

  // ===== Zegar =====
  function updateClock() {
    const now = new Date();
    clockTime.textContent = now.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    clockDate.textContent = now.toLocaleDateString('pl-PL', { weekday: 'short', day: 'numeric', month: 'short' });
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ============================================================
  //  1. FUNKCJE POMOCNICZE
  // ============================================================

  function isNextDeparture(timeStr) {
    const now = new Date();
    const [h, m] = timeStr.split(':').map(Number);
    const depMinutes = h * 60 + m;
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    let diff = depMinutes - nowMinutes;
    if (diff < 0) diff += 24 * 60;
    return diff >= 0 && diff < 60;
  }

  function getLine(id) {
    return BUS_DATA.lines.find(l => l.id === id);
  }

  function toggleFavorite(lineId) {
    const idx = favorites.indexOf(lineId);
    if (idx === -1) favorites.push(lineId);
    else favorites.splice(idx, 1);
    localStorage.setItem('bus_favorites', JSON.stringify(favorites));
    renderAllLinesAndFavorites();
  }

  function isFavorite(lineId) {
    return favorites.includes(lineId);
  }

  // ============================================================
  //  2. RENDEROWANIE EKRANU GŁÓWNEGO (LINIE + ULUBIONE)
  // ============================================================

  function renderAllLinesAndFavorites(filter = '') {
    const query = filter.toLowerCase().trim();

    // Filtrowanie linii
    const filteredLines = BUS_DATA.lines.filter(line => {
      const matchName = line.name.toLowerCase().includes(query);
      const matchId = line.id.toLowerCase().includes(query);
      const matchStops = line.directions.some(dir =>
        dir.stops.some(stop => stop.name.toLowerCase().includes(query))
      );
      return matchName || matchId || matchStops;
    });

    // --- Wszystkie linie ---
    if (filteredLines.length === 0) {
      allLinesContainer.innerHTML = `
        <div class="v-card" style="text-align:center; padding: 20px 10px;">
          <p>😕 Brak wyników</p>
        </div>
      `;
    } else {
      let html = '';
      filteredLines.forEach(line => {
        const stopsPreview = line.directions[0].stops.map(s => s.name).join(' → ');
        const fav = isFavorite(line.id);
        html += `
          <div class="line-card" data-line-id="${line.id}">
            <span class="line-badge">${line.id}</span>
            <div class="line-info">
              <div class="line-name">${line.name}</div>
              <div class="line-stops">${stopsPreview}</div>
            </div>
            <span class="fav-star ${fav ? 'active' : 'inactive'}" data-line-id="${line.id}">${fav ? '⭐' : '☆'}</span>
          </div>
        `;
      });
      allLinesContainer.innerHTML = html;
    }

    // --- Ulubione ---
    const favLines = BUS_DATA.lines.filter(line => favorites.includes(line.id));
    if (favLines.length === 0) {
      favoritesContainer.innerHTML = `
        <div class="v-card" style="text-align:center; padding: 12px; background: var(--accent-light);">
          <p style="font-size: 0.9rem; color: #666;">⭐ Dodaj ulubione, klikając w gwiazdkę.</p>
        </div>
      `;
    } else {
      let html = '';
      favLines.forEach(line => {
        const stopsPreview = line.directions[0].stops.map(s => s.name).join(' → ');
        html += `
          <div class="line-card" data-line-id="${line.id}">
            <span class="line-badge">${line.id}</span>
            <div class="line-info">
              <div class="line-name">${line.name}</div>
              <div class="line-stops">${stopsPreview}</div>
            </div>
            <span class="fav-star active" data-line-id="${line.id}">⭐</span>
          </div>
        `;
      });
      favoritesContainer.innerHTML = html;
    }

    // Eventy dla kart linii (przejście do rozkładu)
    document.querySelectorAll('.line-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Jeśli kliknięto w gwiazdkę – nie przechodź do rozkładu
        if (e.target.classList.contains('fav-star')) return;
        const id = card.dataset.lineId;
        if (id) showSchedule(id);
      });
    });

    // Eventy dla gwiazdek (ulubione)
    document.querySelectorAll('.fav-star').forEach(star => {
      star.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = star.dataset.lineId;
        if (id) toggleFavorite(id);
      });
    });
  }

  // ============================================================
  //  3. RENDEROWANIE ROZKŁADU (Z KIERUNKAMI)
  // ============================================================

  function showSchedule(lineId, directionIdx = 0) {
    const line = getLine(lineId);
    if (!line) return;
    currentLineId = lineId;
    currentDirectionIndex = directionIdx;

    // Ustaw nazwę linii
    scheduleLineName.textContent = `${line.name} – ${line.directions[directionIdx].name}`;

    // Wypełnij select kierunków
    directionSelect.innerHTML = '';
    line.directions.forEach((dir, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = dir.name;
      if (idx === directionIdx) opt.selected = true;
      directionSelect.appendChild(opt);
    });

    // Renderuj przystanki
    renderScheduleStops(line, directionIdx);

    // Przełącz widok
    setActiveView('view-schedule');
  }

  function renderScheduleStops(line, directionIdx) {
    const stops = line.directions[directionIdx].stops;
    let html = '';
    stops.forEach(stop => {
      let timesHtml = stop.times.map(t => {
        const nextClass = isNextDeparture(t) ? 'time-tag next' : 'time-tag';
        return `<span class="${nextClass}">${t}</span>`;
      }).join('');
      html += `
        <div class="stop-item">
          <span class="stop-name">${stop.name}</span>
          <div class="stop-times">${timesHtml}</div>
        </div>
      `;
    });
    scheduleStopsList.innerHTML = html;
  }

  // ============================================================
  //  4. MAPA (LEAFLET)
  // ============================================================

  let mapInstance = null;

  function initMap() {
    if (mapInstance) {
      mapInstance.invalidateSize();
      return;
    }

    const center = [52.052, 20.442]; // środek Żyrardowa
    mapInstance = L.map('map-container').setView(center, 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapInstance);

    // Dodaj znaczniki przystanków
    const coords = BUS_DATA.stopCoordinates;
    for (const [name, pos] of Object.entries(coords)) {
      L.marker(pos)
        .addTo(mapInstance)
        .bindPopup(`<b>${name}</b>`);
    }

    // Dostosuj zoom do znaczników
    const group = L.featureGroup(Object.values(coords).map(pos => L.marker(pos)));
    mapInstance.fitBounds(group.getBounds().pad(0.2));
  }

  // ============================================================
  //  5. PRZEŁĄCZANIE WIDOKÓW
  // ============================================================

  function setActiveView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(viewId);
    if (target) target.classList.add('active');

    navBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.view === viewId) {
        btn.classList.add('active');
      }
    });

    // Jeśli mapa, zainicjuj
    if (viewId === 'view-map') {
      setTimeout(initMap, 100);
    }
  }

  // ============================================================
  //  6. OBSŁUGA WYDARZEŃ
  // ============================================================

  // Wyszukiwanie na ekranie głównym
  searchHome.addEventListener('input', (e) => {
    renderAllLinesAndFavorites(e.target.value);
  });

  // Powrót z rozkładu
  backBtn.addEventListener('click', () => {
    setActiveView('view-home');
    renderAllLinesAndFavorites(searchHome.value);
  });

  // Zmiana kierunku
  directionSelect.addEventListener('change', (e) => {
    const idx = parseInt(e.target.value);
    const line = getLine(currentLineId);
    if (line) {
      renderScheduleStops(line, idx);
      // Aktualizacja nagłówka
      scheduleLineName.textContent = `${line.name} – ${line.directions[idx].name}`;
      currentDirectionIndex = idx;
    }
  });

  // Odśwież rozkład
  refreshBtn.addEventListener('click', () => {
    const line = getLine(currentLineId);
    if (line) {
      renderScheduleStops(line, currentDirectionIndex);
      // Mała animacja
      refreshBtn.textContent = '✅ Odświeżono!';
      setTimeout(() => { refreshBtn.textContent = '🔄 Odśwież rozkład'; }, 1000);
    }
  });

  // Nawigacja dolna
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const viewId = btn.dataset.view;
      if (viewId === 'view-home') {
        renderAllLinesAndFavorites(searchHome.value);
      }
      setActiveView(viewId);
    });
  });

  // ============================================================
  //  7. SERVICE WORKER
  // ============================================================

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('[SW] Zarejestrowany!', reg))
      .catch(err => console.warn('[SW] Błąd rejestracji:', err));
  }

  // ============================================================
  //  8. START
  // ============================================================

  renderAllLinesAndFavorites('');
  setActiveView('view-home');
});
