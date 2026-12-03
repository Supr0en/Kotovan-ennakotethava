# Clean shifter minidemo

## Pää ratkaistava ongelma
- Vuorojoen asettaminan ja conflictien tarkistus/estäminen.
- Work checklist jossa on not done -> pending -> approved.

## Teknologiat
- Node.js
- Express (JavaScript)
- SQLite
- Vite (React ja Typescript)
- LocalStorage (tallentaakseen testikäyttäjän datan inviduaalisiin näkymiin)

## Testidata:
- Roolit/employees: 2 roolia (manager, cleaner) 1 manager, 7 cleaners. (id 1 == mangager ja 2-8 == clener, password: demo123 (password kaikissa käyttäjissä sama))
- Alueet/jobs: 4, 2 with conflicting dates and 2 without. (conflicting dates to test conflicting days).
- Work checklist/job_checklist: 3 checklists with 3 tasks each for 1-3 jobs.

## Säänöt conflictien tarkistuksille:
- Ei saa olla kahta saman aikaista vuoroa. (Tarkistettu tietokannassa).
- Ei voi lisätä työntekijää vuoroon jos on kipeä(sick) tai tauolla/loma(on break).
- Ei voi lähettää(submit) tehtävä(checklist) on pending tai completed, eikä voi approve jos tehtävä ei ole pending.

## Ajan käyttö (päivittäiset tavoitteet):
- Day 1 - Setup: Front-end sekä Back-end toimivat yhdessä sekä testidatan luonti. Päätavoite: testidatan pystyy hakea front-endissä.
- Day 2 - Login: Yksinkertainen login kättäen employeeId sekä salasana sekä näkymien luonit (page(s)/routing). Päätavoite: Yksinkertainen kirjautuminen, sekä sivujen välinen siirtymienn.
- Day 3 - Vurojen hallinta: Vuorojen asettaminen sekä vuorojen poistaminen ja vuorojen katsominen (job board, siivoojat vain näkevät työt joissa on mukana). Päätavoite: Voit asettaaa sekä poistaa vuoroja sekä nähdä omat vuorot.
- Day 4 - Work checklist: Checklist sivulla voit lähettää tehtäviä pending(submit) tilaan, sekä manager voi asettaa hyväksytyiksi(approved). Päätavoite: Tehtävät voi asettaa pending tilaan sekä submit.
- Day 5 - Viimeistely: Tarkistaa toimivuus, alertit conflicteista sekä onnistumisista muutoksista, hieman tyylittelyä.
