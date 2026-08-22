# 🚌 Żyrardów Bus – PWA

Progresywna Aplikacja Webowa (PWA) prezentująca rozkłady jazdy autobusów miejskich w Żyrardowie. Działa offline, zapisuje dane w pamięci podręcznej i może być zainstalowana na ekranie głównym telefonu.

## ✨ Funkcje

- ✅ **Lista linii** z podglądem tras.
- ✅ **Szczegółowy rozkład** z godzinami odjazdów na każdym przystanku.
- ✅ **Wyróżnienie najbliższego odjazdu** (zielona etykieta) w ciągu najbliższej godziny.
- ✅ **Wyszukiwarka** linii i przystanków.
- ✅ **Obsługa offline** (dzięki Service Worker).
- ✅ **Instalacja jako aplikacja** (Android / iOS / Desktop).

## 🛠️ Technologie

- HTML5, CSS3, JavaScript (ES6)
- Manifest PWA
- Service Worker (Cache First)

## 🗂️ Struktura plików

```

.
├── index.html          # Główna strona
├── manifest.json       # Konfiguracja PWA
├── sw.js               # Service Worker
├── css/
│   └── style.css       # Style
├── js/
│   ├── app.js          # Główna logika
│   └── data.js         # Dane rozkładów (przykładowe)
└── README.md

```

## 🚀 Uruchomienie lokalne

1. Sklonuj repozytorium lub pobierz pliki ZIP.
2. Uruchom serwer deweloperski (np. `npx serve .` lub rozszerzenie Live Server w VS Code).
3. Otwórz `http://localhost:3000` w przeglądarce.

## 🌐 Wdrożenie na GitHub Pages / Netlify / Vercel

1. Wypchnij repozytorium na GitHub.
2. Włącz GitHub Pages (ustaw źródło na `main` / katalog główny).
3. Aplikacja będzie dostępna pod adresem `https://[nazwa].github.io/[repozytorium]/`.

## 📝 Dostosowanie danych

Plik `js/data.js` zawiera przykładowe rozkłady dla linii 1, 2 i 3.  
Aby dodać prawdziwe dane, zmodyfikuj obiekt `BUS_DATA`, dodając/zmieniając linie, przystanki i czasy odjazdów.

### Struktura danych:

```javascript
{
  lines: [
    {
      id: '1',
      name: 'Linia 1',
      route: 'Dworzec PKP → Modła',
      stops: [
        { name: 'Dworzec PKP', times: ['05:30', '06:10', ...] },
        ...
      ]
    }
  ]
}
```

## 📱 Instalacja na urządzeniu

- **Android**: Otwórz aplikację w Chrome → kliknij "Dodaj do ekranu głównego".
- **iOS (Safari)**: Kliknij ikonę "Udostępnij" → "Dodaj do ekranu głównego".

## 📄 Licencja

MIT – użyj dowolnie, modyfikuj i rozwijaj.

---

Wygenerowane przez Better DeepSeek dla mieszkańców Żyrardowa 🚌

