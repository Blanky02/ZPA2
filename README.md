# 🚌 Żyrardów Bus – React + Material UI v5 (z widokiem tygodniowym i ulubionymi przystankami)

Rozbudowana wersja aplikacji PWA dla komunikacji miejskiej w Żyrardowie. Zawiera pełną bazę linii (1–5), widok tygodniowy rozkładów, ulubione przystanki (nie tylko linie), rozbudowany ciemny motyw oraz obsługę offline.

## Nowe funkcje

- **Pełna baza linii** – linie 1–5 z wieloma przystankami.
- **Widok tygodniowy** – wybór dnia tygodnia i podgląd rozkładów.
- **Ulubione przystanki** – dodawanie poszczególnych przystanków do ulubionych (nie tylko całych linii).
- **Rozbudowany ciemny motyw** – lepsze kontrasty i spójność.
- **Lepsza obsługa offline** – cache'owanie danych w Service Worker.

## Instrukcja uruchomienia

```bash
npm install
npm start
```

## Wdrożenie na Cloudflare Pages

1. Wypchnij kod na GitHub.
2. W Cloudflare Pages wybierz repozytorium.
3. Ustaw **Build command**: `npm run build`, **Output directory**: `build`.
4. Wdrożenie.

## Struktura danych

Dane znajdują się w `src/data/data.ts`. Możesz je rozszerzać o kolejne linie, przystanki i czasy. Dla każdego przystanku można zdefiniować czasy z podziałem na dni tygodnia (`dayTypes`) oraz opcjonalnie konkretne dni (`daysOfWeek`).

## Licencja

MIT – do wykorzystania i modyfikacji.

---

Wygenerowane przez Better DeepSeek – Żyrardów 2026

