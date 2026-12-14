# Studio R3 — bezpośrednie autorstwo przyczyny zachowania

**Status:** izolowany eksperyment R&D, nie produkt i nie fundament.  
**Gałąź:** `experiment/studio-r3-emitter-authoring-2026-12-14`  
**Baza:** Studio R2 `08d3599c624975529c8f0407d6a87c5b8cefa1c6`  
**Cel:** sprawdzić, czy autor może kształtować przyczynę zachowania bezpośrednio w żywym świecie, a nie przez szukanie pola parametrów.

## Pytanie R3

R2 dowiodło w swoim zakresie, że ręcznie edytowane źródło obrazu i żywy świat mogą mieć osobne zegary, a zmiana źródła nie musi resetować symulacji. R3 stawia ostrzejsze pytanie:

> Czy twórca potrafi wskazać kotwicę emitera, przeciągnąć ją względem statku, zmienić kierunek emisji bezpośrednio na świecie, zobaczyć skutek i cofnąć całą czynność jednym gestem?

W eksperymencie są trzy niezależne interakcje:
- przeciągnięcie statku — zmienia położenie statku i wyłącza automatyczny tor;
- przeciągnięcie pomarańczowej kotwicy — zmienia lokalny offset emitera względem statku;
- przeciągnięcie końca niebieskiej strzałki — ustawia znormalizowany kierunek emisji.

Każdy zakończony gest kotwicy lub kierunku tworzy jedną transakcję w odrębnej historii emitera. Undo/redo cofa całą manipulację, nie ostatnią próbkę ruchu kursora. Anulowany gest wraca do stanu sprzed przeciągnięcia.

## Dwie semantyki źródła

Selektor „Zachowanie istniejących emisji” rozstrzyga, co robią **nowe** cząstki:

- **Żywe wiązanie źródła (`live`)** — cząstki odwołują się do najnowszej rewizji źródła. Zmiana grafiki aktualizuje ich wygląd.
- **Migawka przy emisji (`snapshot`)** — każda cząstka zapamiętuje rewizję źródła z chwili emisji. Późniejsze zmiany nie zmieniają już istniejących instancji.

Zmiana trybu nie przepisuje semantyki cząstek, które już istnieją. Mogą współistnieć stare migawki i nowe żywe wiązania. To celowa, jawna próba dwóch różnych znaczeń autorstwa, nie globalna prawda dla wszystkich symulacji.

## Co dziedziczymy z R2

- model źródłowych klatek, ręczny edytor i historię bitmap;
- oddzielny zegar źródła i symulacji;
- natywne typy okien starej Jaskini;
- cykl życia świata niezależny od pojedynczego widoku;
- testy R2 jako regresję, którą R3 musi zachować.

R3 nie dodaje własnego menedżera okien ani nie zmienia produkcyjnej powłoki. W tej rundzie nadal testujemy na **starej, natywnej Jaskini v6.4** użytej przez R2. To świadomy test zachowania gestu w znanym hostcie; nie jest dowodem integracji z nowym Domem Jaskini Opusa/Astry.

## Dowody wymagane w CI

1. Czysty model: kotwica i kierunek, normalizacja wektora, transakcja całego gestu, undo/redo/cancel.
2. Czysty model: cząstki w trybie snapshot zachowują `sourceRevision`; cząstki live mają referencję do najnowszego źródła.
3. Natywna powłoka Jaskini w Chromium: drag kotwicy i strzałki, pojedynczy undo, niezależność historii od okien.
4. Natywna powłoka: zmiana źródła nie zmienia wyglądu istniejących migawek; żywe cząstki reagują na nową rewizję także przy zatrzymanym zegarze świata.
5. Regresja R2 oraz podstawowych zachowań powłoki.

CI i Chromium są dowodem technicznym. Nie stanowią Owner UX PASS.

## Otwarte ryzyka i ograniczenia

- Brak testu w Operze i testu Właściciela.
- Syntetyczny płomień i statek; brak prawdziwego assetu 3D, ruchu z JURE i właściwych renderów.
- Symulacja w R2 jest lokalnym fixture testowym, nie fizycznym silnikiem ani runtime gry.
- Rewizje użyte przez migawki są trzymane w pamięci bieżącej strony. Nie ma jeszcze trwałego projektu ani odzyskiwania stanu symulacji po reloadzie.
- Nie rozstrzygamy jeszcze, czy edytor powinien zawsze pokazywać uchwyty, czy ujawniać je kontekstowo; to wymaga obserwacji ergonomii na rzeczywistym materiale.
- Nie przenosimy tej semantyki do 3D, Coopege ani całego Studio bez odrębnej kontrpróby.

## Uruchomienie lokalne i testy

```bash
npm ci --no-audit --no-fund
python3 tools/render.py --app jaskinia
python3 tools/render.py --app jaskinia --host web
node experiments/studio-r2/tests/model.test.cjs
node experiments/studio-r3/tests/model.test.cjs
node experiments/studio-r2/tests/native_jaskinia.mjs
node experiments/studio-r3/tests/native_jaskinia.mjs
```

Workflow `.github/workflows/studio-r3-native.yml` jest ograniczony do tej gałęzi i nie publikuje ani nie wdraża strony.

## Oczekiwany następny krok

Najpierw ocenić realne zachowanie tego gestu oraz czy jest poznawczo lepsze od panelu parametrów. Dopiero po tym:
- porównać LIVE vs SNAPSHOT na prawdziwym efekcie, nie tylko płomieniu syntetycznym;
- sprawdzić ten sam rodzaj bezpośredniej relacji na ruchu 3D/JURE jako falsyfikator;
- przenieść potrzebną zdolność do aktualnego hosta Jaskini, jeśli jego kontrakt potwierdzi się w tej próbie.

Nie budować teraz node editora, globalnego timeline ani uniwersalnego formatu emitera.
