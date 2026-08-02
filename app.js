<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#0b1020">
  <meta name="description" content="DSAI — inteligentna platforma ogłoszeniowa.">
  <title>DSAI — kupuj i sprzedawaj łatwiej</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <header class="topbar">
    <a class="brand" href="#" aria-label="DSAI">
      <span class="brand-mark">DS</span>
      <span>DSAI</span>
    </a>
    <button class="primary small" id="addListingTop">Dodaj ogłoszenie</button>
  </header>

  <main>
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">INTELIGENTNE OGŁOSZENIA</span>
        <h1>Sprzedawaj szybciej.<br><span>AI zrobi resztę.</span></h1>
        <p>Dodaj zdjęcie, a DSAI pomoże przygotować tytuł, opis i sugerowaną cenę.</p>
        <div class="hero-actions">
          <button class="primary" id="addListingHero">Dodaj ogłoszenie</button>
          <button class="secondary" id="browseButton">Przeglądaj oferty</button>
        </div>
      </div>
      <div class="ai-card">
        <div class="ai-badge">AI</div>
        <div>
          <strong>Asystent ogłoszeń</strong>
          <p>Gotowy do przygotowania Twojej oferty.</p>
        </div>
      </div>
    </section>

    <section class="search-section" id="offers">
      <div class="search-box">
        <input id="searchInput" type="search" placeholder="Czego szukasz?" aria-label="Wyszukaj ogłoszenia">
        <button id="searchButton">Szukaj</button>
      </div>

      <div class="categories" aria-label="Kategorie">
        <button class="category active" data-category="Wszystko">Wszystko</button>
        <button class="category" data-category="Elektronika">Elektronika</button>
        <button class="category" data-category="Dom">Dom</button>
        <button class="category" data-category="Motoryzacja">Motoryzacja</button>
        <button class="category" data-category="Praca">Praca</button>
      </div>

      <div class="section-heading">
        <div>
          <span class="eyebrow">NAJNOWSZE</span>
          <h2>Ogłoszenia</h2>
        </div>
        <span id="resultCount"></span>
      </div>

      <div class="listings" id="listings"></div>
    </section>
  </main>

  <dialog id="listingDialog">
    <form method="dialog" class="dialog-card" id="listingForm">
      <button class="close" value="cancel" aria-label="Zamknij">×</button>
      <span class="eyebrow">NOWE OGŁOSZENIE</span>
      <h2>Dodaj ofertę</h2>
      <label>
        Tytuł
        <input name="title" required maxlength="80" placeholder="np. Spawarka TIG">
      </label>
      <label>
        Cena
        <input name="price" required maxlength="30" placeholder="np. 2 500 zł">
      </label>
      <label>
        Kategoria
        <select name="category">
          <option>Elektronika</option>
          <option>Dom</option>
          <option>Motoryzacja</option>
          <option>Praca</option>
        </select>
      </label>
      <label>
        Opis
        <textarea name="description" rows="4" maxlength="500" placeholder="Krótko opisz przedmiot lub ofertę"></textarea>
      </label>
      <p class="note">To wersja startowa. Dodane dane są widoczne tylko do odświeżenia strony.</p>
      <button class="primary full" value="default">Dodaj ogłoszenie</button>
    </form>
  </dialog>

  <footer>
    <strong>DSAI</strong>
    <span>Wersja startowa aplikacji</span>
  </footer>

  <script src="/app.js"></script>
</body>
</html>
