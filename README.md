# Historia klasa 5 — powtórka (Grecja i Rzym)

Strony z powtórką rozdziałów z podręcznika **„Wczoraj i dziś”** (Nowa Era, klasa 5):

- **Starożytna Grecja** (rozdział II) → https://real-natita.github.io/historia-5-grecja/
- **Starożytny Rzym** (rozdział III) → https://real-natita.github.io/historia-5-grecja/rzym.html

## Co jest w środku

Każda strona ma:

- notatki z 5 tematów rozdziału,
- tabelę najważniejszych dat,
- słowniczek pojęć z wyszukiwarką,
- 15 fiszek do aktywnej powtórki,
- test z 22 pytaniami (losowa kolejność odpowiedzi, wyjaśnienia, wynik),
- listę kontrolną przed sprawdzianem (postęp zapisuje się w przeglądarce).

## Techniczne

Statyczna strona: `index.html`, `rzym.html`, `style.css`, `app.js`, `quiz-rzym.js`.
Bez zależności i bez procesu budowania. Wystarczy otworzyć `index.html` w przeglądarce
albo włączyć GitHub Pages (branch `main`, katalog `/`).

Aby dodać kolejny rozdział: skopiuj `rzym.html`, podmień treść i ustaw `data-page` w `<body>`,
a pytania do testu dopisz w osobnym pliku `quiz-*.js` (`window.QUIZ_DATA`).
