// ============================================================
//  GŁÓWNA LOGIKA APLIKACJI
//  Obsługa widoków, wyszukiwanie, wyświetlanie rozkładów
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const linesContainer = document.getElementById('lines-container');
  const scheduleCard = document.getElementById('schedule-card');
  const scheduleLineName = document.getElementById('schedule-line-name');
  const scheduleStopsList = document.getElementById('schedule-stops-list');
  const backBtn = document.getElementById('back-to-lines');
  const searchInput = document.getElementById('search-line');

  // Elementy nawigacji
  const navBtns = document.querySelectorAll('.nav-btn');
  const views = {
    lines: document.getElementById('view-lines'),
    schedule: document.getElementById('view-schedule'),
    about: document.getElementById('view-about')
  };

  let currentLineId = null;

  // ============================================================
  //  1. FUNKCJE POMOCNICZE
  // ============================================================

  // Sprawdza, czy czas (HH:MM) jest najbliższy aktualnej godzinie
  function isNextDeparture(timeStr) {
    const now = new Date();
    const [h, m] = timeStr.split(':').map(Number);
    const depMinutes = h * 60 + m;
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    // Różnica w minutach (zakładamy, że odjazd jest dzisiaj)
    let diff = depMinutes - nowMinutes;
    if (diff < 0) diff += 24 * 60; // jeśli już był, bierzemy następny dzień (ale wyświetlamy jako "jutro")
    // Uznajemy za "następny", jeśli różnica jest mniejsza niż 60 minut i nie ujemna
    return diff >= 0 && diff < 60;
  }

  // ============================================================
  //  2. RENDEROWANIE LISTY LINII
  // ============================================================

  function renderLines(filter = '') {
    const query = filter.toLowerCase().trim();
    const filteredLines = BUS_DATA.lines.filter(line => {
      const matchName = line.name.toLowerCase().includes(query);
      const matchRoute = line.route.toLowerCase().includes(query);
      const matchStops = line.stops.some(stop => stop.name.toLowerCase().includes(query));
      return matchName || matchRoute || matchStops;
    });

    if (filteredLines.length === 0) {
      linesContainer.innerHTML = `
        <div class="v-card" style="text-align:center; padding: 30px 10px;">
          <p style="font-size: 1.2rem;">😕 Brak wyników</p>
          <p style="color: #888;">Nie znaleziono linii ani przystanku.</p>
        </div>
      `;
      return;
    }

    let html = '';
    filteredLines.forEach(line => {
      const stopsPreview = line.stops.map(s => s.name).join(' → ');
      html += `
        <div class="line-card" data-line-id="${line.id}">
          <span class="line-badge">${line.id}</span>
          <div class="line-info">
            <div class="line-name">${line.name}</div>
            <div class="line-stops">${stopsPreview}</div>
          </div>
          <span class="line-arrow">›</span>
        </div>
      `;
    });
    linesContainer.innerHTML = html;

    // Event listener dla każdej karty linii
    document.querySelectorAll('.line-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.lineId;
        showSchedule(id);
      });
    });
  }

  // ============================================================
  //  3. RENDEROWANIE ROZKŁADU (SZCZEGÓŁY)
  // ============================================================

  function showSchedule(lineId) {
    const line = BUS_DATA.lines.find(l => l.id === lineId);
    if (!line) return;

    currentLineId = lineId;
    scheduleLineName.textContent = `${line.name} – ${line.route}`;

    let html = '';
    line.stops.forEach(stop => {
      // Generowanie znaczników czasu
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

    // Przełącz widoki
    setActiveView('schedule');
  }

  // ============================================================
  //  4. PRZEŁĄCZANIE WIDOKÓW
  // ============================================================

  function setActiveView(viewId) {
    // Ukryj wszystkie widoki
    Object.values(views).forEach(v => v.classList.remove('active'));
    // Pokaż wybrany
    const target = document.getElementById(viewId);
    if (target) target.classList.add('active');

    // Aktualizacja przycisków nawigacji (dla widoków głównych)
    navBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.view === viewId) {
        btn.classList.add('active');
      }
    });
  }

  // ============================================================
  //  5. OBSŁUGA WYDARZEŃ
  // ============================================================

  // Powrót do listy linii
  backBtn.addEventListener('click', () => {
    setActiveView('view-lines');
    renderLines(searchInput.value); // odśwież z aktualnym filtrem
  });

  // Nawigacja dolna
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const viewId = btn.dataset.view;
      if (viewId === 'view-lines') {
        renderLines(searchInput.value);
      }
      setActiveView(viewId);
    });
  });

  // Wyszukiwanie linii
  searchInput.addEventListener('input', (e) => {
    renderLines(e.target.value);
  });

  // ============================================================
  //  6. REJESTRACJA SERVICE WORKER
  // ============================================================

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('[SW] Zarejestrowany!', reg))
      .catch(err => console.warn('[SW] Błąd rejestracji:', err));
  }

  // ============================================================
  //  7. START
  // ============================================================

  renderLines('');
  setActiveView('view-lines');
});
