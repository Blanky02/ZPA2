<<<<<<< HEAD
# 🚌 Żyrardów Bus – React + Material UI v5 (z widokiem tygodniowym i ulubionymi przystankami)

Rozbudowana wersja aplikacji PWA dla komunikacji miejskiej w Żyrardowie. Zawiera pełną bazę linii (1–5), widok tygodniowy rozkładów, ulubione przystanki (nie tylko linie), rozbudowany ciemny motyw oraz obsługę offline.

## Nowe funkcje

- **Pełna baza linii** – linie 1–5 z wieloma przystankami.
- **Widok tygodniowy** – wybór dnia tygodnia i podgląd rozkładów.
- **Ulubione przystanki** – dodawanie poszczególnych przystanków do ulubionych (nie tylko całych linii).
- **Rozbudowany ciemny motyw** – lepsze kontrasty i spójność.
- **Lepsza obsługa offline** – cache'owanie danych w Service Worker.

## Instrukcja uruchomienia
=======
# 🚌 Żyrardów Bus – React + Material UI v5

Nowoczesna aplikacja PWA dla komunikacji miejskiej w Żyrardowie. Zawiera rozkłady jazdy, mapę przystanków, ulubione linie i przystanki, widok tygodniowy oraz przełącznik motywu jasny/ciemny.

## ✨ Funkcje

- **React + TypeScript** – solidna baza kodu.
- **Material UI v5** – komponenty zgodne z Material Design.
- **PWA** – instalowalna, działa offline.
- **Rozszerzone dane** – linie 1–5 z przykładowymi rozkładami.
- **Mapa** – przystanki zaznaczone na mapie Leaflet.
- **Ulubione** – zapisywane w localStorage.
- **Wyszukiwarka** – po nazwach linii, numerach i przystankach.
- **Wybór kierunku** – dla każdej linii.
- **Wyróżnienie najbliższego odjazdu** – podświetlony na zielono.
- **Widok tygodniowy** – wybór dnia tygodnia i podgląd rozkładów.
- **Ulubione przystanki** – dodawanie poszczególnych przystanków do ulubionych.
- **Rozbudowany ciemny motyw** – lepsze kontrasty i spójność.
- **Lepsza obsługa offline** – cache'owanie danych w Service Worker.

## 🛠️ Technologie

- React 18
- TypeScript
- Material UI v5 (Emotion)
- Leaflet + react-leaflet
- Service Worker (PWA)

## 🚀 Uruchomienie
>>>>>>> 5223e19 (dodano dane z PDF-ów dla lini 0-10)

```bash
npm install
npm start
```

<<<<<<< HEAD
## Wdrożenie na Cloudflare Pages
=======
Aplikacja będzie dostępna pod adresem `http://localhost:3000`.

## 📦 Budowanie

```
npm run build
```

## 🌐 Wdrożenie na Cloudflare Pages
>>>>>>> 5223e19 (dodano dane z PDF-ów dla lini 0-10)

1. Wypchnij kod na GitHub.
2. W Cloudflare Pages wybierz repozytorium.
3. Ustaw **Build command**: `npm run build`, **Output directory**: `build`.
4. Wdrożenie.

<<<<<<< HEAD
## Struktura danych

Dane znajdują się w `src/data/data.ts`. Możesz je rozszerzać o kolejne linie, przystanki i czasy. Dla każdego przystanku można zdefiniować czasy z podziałem na dni tygodnia (`dayTypes`) oraz opcjonalnie konkretne dni (`daysOfWeek`).

## Licencja

MIT – do wykorzystania i modyfikacji.
=======
## 📁 Struktura

```
src/
├── components/
│   ├── Layout/         # Header, BottomNav, MainLayout
│   ├── Lines/          # LinesList, LineCard, FavoritesSection
│   ├── Schedule/       # ScheduleView, StopItem
│   ├── WeekView/       # WeekView (widok tygodniowy)
│   ├── Favorites/      # FavoriteStops
│   ├── Map/            # MapView
│   └── About/          # AboutView
├── context/            # ThemeContext, DataContext
├── data/               # data.ts (przykładowe dane), gtfsData.ts (generowany)
├── hooks/              # useLocalStorage
├── types/              # TypeScript typy
├── App.tsx
├── index.tsx
└── ...
```

## 📝 Dostosowanie danych

- **Przykładowe dane** – plik `src/data/data.ts` zawiera przykładowe rozkłady dla linii 1–5.
- **Prawdziwe dane GTFS** – uruchom `node scripts/fetchGtfs.js` aby pobrać aktualne rozkłady z Żyrardowa. Skrypt wygeneruje plik `src/data/gtfsData.ts`, który zostanie użyty zamiast przykładowych danych.

## 📱 Instalacja na urządzeniu

- **Android**: Chrome → "Dodaj do ekranu głównego".
- **iOS**: Safari → "Udostępnij" → "Dodaj do ekranu głównego".
>>>>>>> 5223e19 (dodano dane z PDF-ów dla lini 0-10)

---

Wygenerowane przez Better DeepSeek – Żyrardów 2026

