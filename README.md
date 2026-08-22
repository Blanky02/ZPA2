# 🚌 Żyrardów Bus – React + Material UI v5

Nowoczesna aplikacja PWA dla komunikacji miejskiej w Żyrardowie. Przepisana na React z wykorzystaniem Material UI v5, TypeScript, kontekstem motywu (jasny/ciemny z zapamiętywaniem), rozszerzoną strukturą danych (dni tygodnia, przewoźnicy) oraz mapą Leaflet.

## ✨ Funkcje

- **React + TypeScript** – solidna baza kodu.
- **Material UI v5** – komponenty zgodne z Material Design, motyw jasny/ciemny z przełącznikiem.
- **PWA** – instalowalna, działa offline.
- **Rozszerzone dane** – każdy przystanek ma czasy z podziałem na dni tygodnia i weekend.
- **Mapa** – przystanki zaznaczone na mapie Leaflet.
- **Ulubione** – zapisywane w localStorage.
- **Wyszukiwarka** – po nazwach linii, numerach i przystankach.
- **Wybór kierunku** – dla każdej linii.
- **Wyróżnienie najbliższego odjazdu** – podświetlony na zielono.

## 🛠️ Technologie

- React 18
- TypeScript
- Material UI v5 (Emotion)
- Leaflet + react-leaflet
- Service Worker (PWA)

## 🚀 Uruchomienie

```bash
npm install
npm start
```

## 📦 Budowanie

```
npm run build
```

## 🌐 Wdrożenie na Cloudflare Pages

1. Wypchnij repozytorium na GitHub.
2. W Cloudflare Pages → **Create a project** → wybierz repo.
3. **Build command**: `npm run build`
4. **Output directory**: `build`
5. Kliknij **Save and Deploy**.

## 📁 Struktura

```
src/
├── components/
│   ├── Layout/         # Header, BottomNav, MainLayout
│   ├── Lines/          # LinesList, LineCard, FavoritesSection
│   ├── Schedule/       # ScheduleView, StopItem
│   ├── Map/            # MapView
│   └── About/          # AboutView
├── context/            # ThemeContext, DataContext
├── data/               # data.ts (przykładowe dane z dniami tygodnia)
├── hooks/              # useLocalStorage
├── types/              # TypeScript typy
├── App.tsx
├── index.tsx
└── ...
```

## 📝 Dostosowanie danych

Plik `src/data/data.ts` zawiera przykładowe dane. Możesz je rozbudować o więcej linii, przystanków i czasów z uwzględnieniem dni tygodnia.

---

Wygenerowane przez Better DeepSeek – Żyrardów 2026

