# Biblioteka Jozzpoly — brief dla agentów

Zrzut: 2026-12-25 01:28 UTC. Pokrycie: 29/29 repo (29 publicznych, 0 prywatnych). To migawka, nie żywa prawda: przed działaniem sprawdź żywy branch, PR i CI.

## Zasady pracy
**Granica rozstrzygnięta przez właściciela, jego słowami (10 XI 2026):** „Istotne nieodwracalne decyzje dotyczące mojego dorobku, prywatności, dostępu, pieniędzy i rzeczywistego przełączenia używanej Jaskini” zostają z nim. Reszta to zawodowy osąd agentów.

**I druga jego zasada, też jego słowami (13 XI 2026), bez której pierwsza paraliżuje:** „jak coś ma być tańsze do wprowadzenia niż zapytanie mnie o zgodę, jest pozytywne i łatwe do cofnięcia to tak właśnie powinieneś postępować”.

Nasze własne reguły czytania tych danych (nie jego słowa):
- Zdania „po co jest to repo” i przypisanie do rodzin to hipotezy Claude; właściciel je zatwierdza, poprawia albo odrzuca w Bibliotece.
- Najnowsza gałąź to nie front. Gdzie żyje praca, mówią README/dokumenty wejścia i PR-y (pole `wskazana`).
- Gałęzi nie kasujemy: dla wielu prac gałąź jest jedyną kopią.
- Nic nie znika, dopóki jego sens nie jest zapisany gdzie indziej.

## Żywe istoty
_Czy postać w grze może naprawdę żyć: czuć, pamiętać, działać sama i być partnerem?_ (hipoteza)

### Companion-Brain-Lab
- Po co (hipoteza): Towarzysz gracza z prawdziwym, lokalnym mózgiem: autonomia, współpraca taktyczna i szybkie polecenia.
- README: Independent R&D on embodied cooperation between a player and one-to-few NPC teammates. The aim is a competent, readable, correctable partner in a real shared world—not a chatbot, follower demo, behavior-list framework, or debug-only success.
- Życie: żywe · ostatnia aktywność: dziś · commitów 1497 · gałęzi 2 · PR otwartych 1
- Stan według repo (`docs/STATE.md`, 2026-11-10): „The project studies competent embodied cooperative NPCs: one, later a few companions, with a cheap local live brain, useful preparation/combat and situational initiative, quick player direction and correction, and inspectable factual World consequences. The…”
  - dalej według notatki: That a document named CURRENT.md from Sep 27 is today's execution plan. Its wide account is historically useful, but this snapshot + live evidence + new Owner input…
  - dalej według notatki: That the most recent experimental PR was merged or endorsed. It was not. The PR/archive status may change when cleanup completes: consult the manifest and live Git refs.
  - dalej według notatki: That Jaskinia is one shared game world, a universal AI engine, or an obligation to migrate another repository.
- [poważne] main stoi od 11 lis, a najświeższy commit jest na opus-code/suwaki-jaskini (25 gru).
- [średnie] 6 dokumentów wejścia na main: AGENTS.md, CLAUDE.md, README.md, archive/README.md i inne.
- Dokumenty wejścia: `AGENTS.md`, `CLAUDE.md`, `README.md`, `archive/README.md`, `docs/CURRENT.md`, `docs/STATE.md`
- Pages: https://jozzpoly.github.io/Companion-Brain-Lab/
- Repo: https://github.com/Jozzpoly/Companion-Brain-Lab

### ReflexBrain-Lab
- Po co (hipoteza): Czy tani, lokalny mechanizm uczący się wyciągnie znaczenie z prywatnego doświadczenia żyjącego, ucieleśnionego aktora.
- README: Stan badań: 10 listopada 2026. Ten plik i AGENTS.md są niezależne od ChatGPT, Clauda, Codexa, Groka i pamięci rozmów. Właściciel może przez pewien czas nie korzystać z GPT. Nie wymagaj od niego ręcznego odtwarzania historii projektu.
- Życie: żywe · ostatnia aktywność: dziś · commitów 1761 · gałęzi 17 · PR otwartych 10
- [średnie] Na main nie ma kodu: 7 plików, same dokumenty i konfiguracja.
- [średnie] 17 gałęzi na remote; 16 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- Dokumenty wejścia wskazują gałęzie: `delivery/r8-private-windows-playtest-2026-10-26`
- Dokumenty wejścia: `AGENTS.md`, `README.md`
- Pages: https://jozzpoly.github.io/ReflexBrain-Lab/
- Repo: https://github.com/Jozzpoly/ReflexBrain-Lab

### Llm-Live-NPC
- Po co (hipoteza): NPC napędzany małym LLM, który mieszka w świecie: widzi tylko swoje, pamięta i działa wyłącznie przez sprawdzone możliwości świata.
- README: [!IMPORTANT] Stan na 14 XI 2026 (Opus czatu, tylko dokumentacja). main to historyczne laboratorium transportu P0 z 5 IX 2026, nie obecna implementacja pięciu mieszkańców SPC. Nowszy kod leży w niescalonych PR-ach i nie jest zakwalifikowany przez właściciela. Mapa repo, wejście dla agentów i audyt ga
- Życie: żywe · ostatnia aktywność: 3 dni temu · commitów 2629 · gałęzi 79 · PR otwartych 42
- Stan według repo (`docs/PROJECT_STATE.md`, 2026-09-05): „P0 — infrastructure + replaceable model transport qualified. Ready to close and move to P1.”
  - dalej według notatki: Can a lightweight LLM-driven NPC become a believable resident of a game world by receiving bounded perception, maintaining its own experience/beliefs, and acting only…
- [poważne] 79 gałęzi na remote; 72 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- Dokumenty wejścia wskazują gałęzie: `maintenance/vendor-neutral-takeover-2026-11-10`
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `docs/PROJECT_STATE.md`
- Repo: https://github.com/Jozzpoly/Llm-Live-NPC

### Gloopipelago
- Po co (hipoteza): Obserwatorium żywej ewolucji: mały świat, w którym proste organizmy tworzą czytelne historie.
- README: Gloopipelago is a living evolution observatory: a small spatial world where simple organisms and their environment can create legible evolutionary histories, while the same underlying world remains experimentally inspectable enough that surprising outcomes can be investigated rather than merely narr
- Życie: stygnące · ostatnia aktywność: 19 dni temu · commitów 184 · gałęzi 20 · PR otwartych 4
- Stan według repo (`docs/CURRENT_STATE.md`, 2026-12-05): „OWNER PRODUCT FAIL (2026-09-10) on the M3 + x40 + M4 stack, after its machine pass. No work since; the redesign has a plan and a gap ledger, no code. main itself stops at the M3 contract.”
  - dalej według notatki: Read the Owner FAIL receipt and the gap ledger on branch genome-embodiment-redesign-audit-2026-09-10 before touching code.
  - dalej według notatki: Run the ledger's isolated micro-probes in its order: A developmental allocation, B slime external memory, C cross-feeding, D lifetime plasticity.
  - dalej według notatki: Keep PRs #11–#14 open as donors (world/view, honest x40, mosaic, legibility); do not merge or tune them.
- [średnie] 10 gałęzi mieści się w całości w main: ich usunięcie nie straci żadnego commita.
- Dokumenty wejścia wskazują gałęzie: `genome-embodiment-redesign-audit-2026-09-10`, `m5a-dynamic-habitat-memory-audit-2026-09-10`
- Dokumenty wejścia: `README.md`, `docs/CURRENT_STATE.md`
- Repo: https://github.com/Jozzpoly/Gloopipelago

### Cognitive-Ecology-Lab
- Po co (hipoteza): Pytało, czy mechanizmy poznawcze, które współpracują albo rywalizują, dają przewagę, której żaden nie ma osobno. Zamknięte werdyktem Ownera 9 paź 2026 (FAIL); pytanie zostaje zapisane, laboratorium nie jest kontynuowane.
- README: FINAL OWNER PRODUCT VERDICT (2026-10-09): FAIL. Do not resume, present, recommend or develop this lab. The Owner requested its removal.
- Życie: zakończone · ostatnia aktywność: 76 dni temu · commitów 72 · gałęzi 2 · PR otwartych 0
- Stan według repo (`docs/STATE.md`, 2026-10-09): „TERMINATED · OWNER FAIL · REPOSITORY REMOVAL REQUESTED.”
- [poważne] Repo samo o sobie mówi: „TERMINATED” (9 paź).
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `docs/STATE.md`
- Repo: https://github.com/Jozzpoly/Cognitive-Ecology-Lab

## Ciało i ruch
_Jak dać graczowi i aktorowi fizyczne ciało, które słucha intencji, zamiast przeszkadzać?_ (hipoteza)

### Combat-Lab
- Po co (hipoteza): Odkrywanie ucieleśnionej walki i ruchu. Na main stoi neutralna próbka, a prawdziwe eksperymenty żyją na osobnych gałęziach.
- README: Eksperymentalne laboratorium ruchu, fizycznie różnych ciał, tłumu, kontaktu i zmienianej przez człowieka materii. Nie jest gotową grą ani zaakceptowanym silnikiem walki.
- Życie: żywe · ostatnia aktywność: dziś · commitów 2030 · gałęzi 4 · PR otwartych 1
- Stan według repo (`docs/RESEARCH_STATE.md`, 2026-11-10): „Cel: odkrywać w otwartym, edytowalnym świecie fizycznie odmienne organizmy, rzeczywisty ruch i nacisk, relacje ciał/materii, crowds, reakcje, a w przyszłości walkę. Nie budować ponownie ruchu kulek po trasach ani…”
- [średnie] main stoi od 11 lis, a najświeższy commit jest na opus-code/jaskinia-linijka (24 gru).
- [średnie] 4 dokumenty wejścia na main: AGENTS.md, README.md, docs/RESEARCH_STATE.md, docs/history/RESEARCH_STATE_OVERLAYS_THROUGH_2026-10-10.md.
- Dokumenty wejścia wskazują gałęzie: `archive/all-research-pre-provider-handoff-2026-11-10`, `rehearsal/current`
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `docs/RESEARCH_STATE.md`, `docs/history/RESEARCH_STATE_OVERLAYS_THROUGH_2026-10-10.md`
- Pages: https://jozzpoly.github.io/Combat-Lab/
- Repo: https://github.com/Jozzpoly/Combat-Lab

### Box3d-Character-Controler
- Po co (hipoteza): Laboratorium ucieleśnionego gracza: fizyczne ciało, które nie odbiera kontroli ani frajdy. Tu powstała lekcja E17.
- README: Public browser laboratory for one broader question: How can a player possess a physically meaningful body while retaining enough control, readability and fun that physics becomes part of gameplay rather than an obstacle?
- Życie: żywe · ostatnia aktywność: dziś · commitów 978 · gałęzi 22 · PR otwartych 0
- Stan według repo (`docs/PROJECT_STATE.md`, 2026-09-10): „The repository remains an Embodied Player Laboratory, not a realistic-ragdoll project.”
- [średnie] 22 gałęzie na remote; 19 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- Dokumenty wejścia wskazują gałęzie: `archive/pre-cleanup-2026-09-09-dca388f4`
- Dokumenty wejścia: `README.md`, `docs/PROJECT_STATE.md`, `docs/README.md`
- Pages: https://jozzpoly.github.io/Box3d-Character-Controler/
- Repo: https://github.com/Jozzpoly/Box3d-Character-Controler

### Jozz-Universal-Rig-Editor
- Po co (hipoteza): Lokalny warsztat do riggowania intencji na prawdziwych assetach. Fundament przetestowałeś, potem świadomie go wstrzymałeś.
- README: JURE is a local web workbench for visually authoring rig intent on real assets without making source files, renderer state, or runtime state the authored truth.
- Życie: wstrzymane · ostatnia aktywność: 104 dni temu · commitów 372 · gałęzi 49 · PR otwartych 1
- Stan według repo (`docs/STATUS.md`): „The owner-tested foundation is usable and the project is intentionally paused before the next fundamental product/design phase.”
  - dalej według notatki: Design JURE as the owner's practical visual rigging workbench for current projects, with JV/JV-Web as the first real consumer and later native JV / JV+VAW possible…
  - dalej według notatki: minimal SourceRevision vs placed source instance/registration semantics;
  - dalej według notatki: how many real source joints/parts/meshes map to multiple RigElements without importing renderer ontology into the kernel;
- [poważne] 49 gałęzi na remote; 43 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- Dokumenty wejścia wskazują gałęzie: `checkpoint/foundation-bind00-owner-tested-2026-08-15`
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `docs/STATUS.md`
- Repo: https://github.com/Jozzpoly/Jozz-Universal-Rig-Editor

## Materia i świat
_Z czego jest zrobiony świat: edytowalna materia, cała planeta, skan, który można dotknąć?_ (hipoteza)

### Splot
- Po co (hipoteza): Mały żywy świat 2.5D: materia, którą można przekształcać, kilka poziomów i zachowania, które reagują na zmiany. Grywalny punkt wyjścia, a geometria K3 jako osobny dawca.
- README: Status (2026-10-18): experimental / Owner review pending. This public repository holds a reproducible playable baseline and a separate, non-promoted construction-geometry research donor. It is not a validated game engine, not the canonical geometry system for Feniks Studio, and not a replacement for
- Życie: uśpione · ostatnia aktywność: 59 dni temu · commitów 477 · gałęzi 5 · PR otwartych 4
- [średnie] 4 dokumenty wejścia na main: AGENTS.md, README.md, docs/CURRENT_STATE.md, donors/k3-geometry/README.md.
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `docs/CURRENT_STATE.md`, `donors/k3-geometry/README.md`
- Repo: https://github.com/Jozzpoly/Splot

### FrameMatter-Lab
- Po co (hipoteza): Edytowalna materia świata, która bywa statyczna albo dynamiczna i nie traci przy tym tożsamości (Godot).
- README: Research lab for an editable systemic-world substrate where local Matter can become static or dynamic physical space without logical identity collapsing into engine representation.
- Życie: uśpione · ostatnia aktywność: 74 dni temu · commitów 796 · gałęzi 12 · PR otwartych 1
- Dokumenty wejścia: `README.md`, `docs/archive/README.md`, `docs/evidence/README.md`
- Repo: https://github.com/Jozzpoly/FrameMatter-Lab

### Jozz-Splat-Game-Lab
- Po co (hipoteza): Prawdziwe skany Gaussian Splatting zamienione w światy gry, które można fizycznie testować.
- README: Evidence-driven R&D for turning real Gaussian Splatting captures into spatially grounded, physically testable game worlds.
- Życie: uśpione · ostatnia aktywność: 131 dni temu · commitów 184 · gałęzi 13 · PR otwartych 1
- Stan według repo (`docs/PROJECT_STATE.md`, 2026-08-15): „W0.2 GRAVITY — VERIFIED / W0.3 METRIC SCALE NEXT”
  - dalej według notatki: W0.3 must infer one metric scale from independently known real-world distances while preserving raw source evidence.
  - dalej według notatki: W0.3a — two-point foreground distance measurement;
  - dalej według notatki: W0.3b — explicit entry of known real metres + provenance note;
- [średnie] 4 dokumenty wejścia na main: AGENTS.md, AI_PROJECT_MEMORY.md, README.md, docs/PROJECT_STATE.md.
- Dokumenty wejścia wskazują gałęzie: `agent/w0-2-gravity`
- Dokumenty wejścia: `AGENTS.md`, `AI_PROJECT_MEMORY.md`, `README.md`, `docs/PROJECT_STATE.md`
- Repo: https://github.com/Jozzpoly/Jozz-Splat-Game-Lab

## Maszyny i pojazdy
_Zbuduj, uruchom, obserwuj, popraw, wsiądź i jedź: warsztat maszyn od wokseli po natywny C._ (hipoteza)

### PROJECT-ANVIL-Machine-Matter-Physical-Fabric-Laboratory
- Po co (hipoteza): Maszyny z materii zamiast katalogu części: malujesz w materii właściwości, a laboratorium kompiluje je do fizyki.
- README: Machine Matter / Physical Fabric Laboratory PROJECT ANVIL is an experimental R&D laboratory for a deliberately unusual idea: Author persistent semantic matter and local physical intent, then compile them into disposable runtime representations appropriate to the simulation.
- Życie: żywe · ostatnia aktywność: dziś · commitów 605 · gałęzi 56 · PR otwartych 4
- Stan według repo (`docs/CURRENT_HANDOFF.md`): „SEALED — HANDOFF READY / ANVIL-10 ACCEPTED / EPOCH I CLOSED / P06 PRODUCT DESIGN ACCEPTED / C6 IMPLEMENTATION READY / NO ACTIVE MATERIAL WORK / I1 NEXT”
- [średnie] main stoi od 21 sie, a najświeższy commit jest na integration/r2-jaskinia-sliders (25 gru).
- [średnie] 56 gałęzi na remote; 24 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- [średnie] 30 gałęzi mieści się w całości w main: ich usunięcie nie straci żadnego commita.
- [średnie] 4 dokumenty wejścia na main: AGENTS.md, AI_PROJECT_MEMORY.md, README.md, docs/CURRENT_HANDOFF.md.
- Dokumenty wejścia wskazują gałęzie: `integration/studio-v0-i1-first-loop`
- Dokumenty wejścia: `AGENTS.md`, `AI_PROJECT_MEMORY.md`, `README.md`, `docs/CURRENT_HANDOFF.md`
- Pages: https://jozzpoly.github.io/PROJECT-ANVIL-Machine-Matter-Physical-Fabric-Laboratory/
- Repo: https://github.com/Jozzpoly/PROJECT-ANVIL-Machine-Matter-Physical-Fabric-Laboratory

### JV-Box3D-Web-experiment
- Po co (hipoteza): JV Web: przeglądarkowa linia Jozz Vehicle, którą można prowadzić na komputerze i telefonie; demo dla znajomych.
- README: JV Web is the browser product line for Jozz Vehicle: a driveable desktop/mobile product, practical vehicle-physics R&D surface and evidence-backed experimentation environment.
- Życie: żywe · ostatnia aktywność: dziś · commitów 2045 · gałęzi 9 · PR otwartych 0
- Stan według repo (`docs/PROJECT_STATE.md`, 2026-09-13): „NORMAL PRODUCT ITERATION / SPAWN QOL ACCEPTED”
  - dalej według notatki: Spawn no longer controls the schedule.
  - dalej według notatki: useful natural physical steering self-return;
  - dalej według notatki: visual wheel presentation / width judgement;
- [średnie] 5 dokumentów wejścia na main: AGENTS.md, AI_PROJECT_MEMORY.md, README.md, docs/HANDOFF.md i inne.
- Dokumenty wejścia wskazują gałęzie: `preview/owner-control`
- Dokumenty wejścia: `AGENTS.md`, `AI_PROJECT_MEMORY.md`, `README.md`, `docs/HANDOFF.md`, `docs/PROJECT_STATE.md`
- Pages: https://jozzpoly.github.io/JV-Box3D-Web-experiment/
- Repo: https://github.com/Jozzpoly/JV-Box3D-Web-experiment

### voxel-aeronautics-workshop
- Po co (hipoteza): Warsztat maszyn budowanych blok po bloku: budujesz, uruchamiasz w fizyce i rozumiesz, dlaczego lecą albo się rozpadają.
- README: Workbench Foundation - Gate C Stable Base Desktop voxel engineering sandbox where the player builds, tests and pilots their own machine. Gate C is the stable gameplay base: Blueprint v12 Assembly Spaces, deterministic multi-body compilation, articulated real-Cannon flight, strict runtime ownership a
- Życie: żywe · ostatnia aktywność: 3 dni temu · commitów 560 · gałęzi 3 · PR otwartych 1
- Stan według repo (`AI_PROJECT_MEMORY.md`): „Current source of truth: Workbench Foundation on stable Gate C.”
- [średnie] 5 dokumentów wejścia na main: AI_PROJECT_MEMORY.md, README.md, docs/README.md, docs/recovery/README.md i inne.
- Dokumenty wejścia: `AI_PROJECT_MEMORY.md`, `README.md`, `docs/README.md`, `docs/recovery/README.md`, `tools/blockbench_import_studio/README.md`
- Pages: https://jozzpoly.github.io/voxel-aeronautics-workshop/
- Repo: https://github.com/Jozzpoly/voxel-aeronautics-workshop

### WebXR-Lab
- Po co (hipoteza): Riftworks: inżynieryjny sandbox w przeglądarce i VR z krótką pętlą zbuduj, uruchom, obserwuj, popraw.
- README: Riftworks is a browser/VR engineering sandbox focused on a short creative loop: build → run → observe → improve
- Życie: uśpione · ostatnia aktywność: 100 dni temu · commitów 300 · gałęzi 3 · PR otwartych 1
- Dokumenty wejścia: `AGENTS.md`, `README.md`
- Repo: https://github.com/Jozzpoly/WebXR-Lab

### Jozzue_Vehicles_Sandbox
- Po co (hipoteza): Następna generacja Jozz Vehicle w pętli: buduj, uruchom, obserwuj, popraw, wsiądź i jedź.
- README: Research repository for the next generation of Jozz Vehicle. Experiments are evidence, not architecture.
- Życie: uśpione · ostatnia aktywność: 109 dni temu · commitów 257 · gałęzi 41 · PR otwartych 0
- [poważne] 41 gałęzi na remote; 33 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- Dokumenty wejścia wskazują gałęzie: `rep4-b3-owner-checkpoint`
- Dokumenty wejścia: `README.md`
- Repo: https://github.com/Jozzpoly/Jozzue_Vehicles_Sandbox

### Box3d_FunProject
- Po co (hipoteza): Natywny sandbox pojazdów w C17 na silniku Box3D Erina Catto. README na main to wciąż README samego silnika.
- README: Box3D is a 3D physics engine for games.
- Życie: uśpione · ostatnia aktywność: 111 dni temu · commitów 585 · gałęzi 5 · PR otwartych 0
- Stan według repo (`docs/CURRENT_STATE_INDEX_PL.md`, 2026-07-08): „Status (2026-07-08): M2.5/M3A/M3B.3 + M4 + M5.2 zwalidowane; fizyka przebudowana”
  - dalej według notatki: 2026-07-11 — aktywny plan: PLAN_FINALIZACJA_NADWOZIA_I_RIGU_2026_07_11_PL.md
- [poważne] README na main to README silnika Box3D, a nie Twojego projektu.
- [średnie] Ostatni przebieg CI na main jest czerwony (24 lip).
- Dokumenty wejścia: `README.md`, `assets/README.md`, `docs/CURRENT_STATE_INDEX_PL.md`
- Repo: https://github.com/Jozzpoly/Box3d_FunProject

### JV-Box3D-Web-Public
- Po co (hipoteza): Publiczne wdrożenie JV Web, zawierające wyłącznie gotowe artefakty.
- README: Public, artifact-only deployment repository for JV Web.
- Życie: uśpione · ostatnia aktywność: 124 dni temu · commitów 50 · gałęzi 2 · PR otwartych 0
- Stan według repo (`HANDOFF.md`): „This repository is public artifact/provenance only. Product development belongs in Jozzpoly/JV-Box3D-Web-experiment.”
- [średnie] 5 plików większych niż 5 MB na main (największy: __jv_scan__/tiles/tile_003.bin, 11.5 MB).
- Dokumenty wejścia wskazują gałęzie: `preview/p1-2-owner`
- Dokumenty wejścia: `AGENTS.md`, `HANDOFF.md`, `README.md`
- Pages: https://jozzpoly.github.io/JV-Box3D-Web-Public/
- Repo: https://github.com/Jozzpoly/JV-Box3D-Web-Public

## Gry ze znajomymi
_Grać razem: karty przy wspólnym stole, wspólny fizyczny świat, kooperacja w sieci lokalnej._ (hipoteza)

### Tysi-c-The-Game
- Po co (hipoteza): Tysiąc w przeglądarce dla znajomych: prywatne stoły, boty i fizyczny język kart.
- README: Codename: Tysiąc The Game Browser-first Tysiąc for desktop and mobile: private friend tables, bots, explicit rule profiles, and a presentation layer rebuilt around a more physical digital-card language.
- Życie: żywe · ostatnia aktywność: dziś · commitów 1090 · gałęzi 81 · PR otwartych 7
- Stan według repo (`docs/EXECUTION_STATE.md`, 2026-10-20): „Tysiąc is a real, playable three-player digital card table for desktop and mobile, solo/bot and friend play — not a generic card framework, repository-cleanup exercise, or permanent R&D treadmill. Physical card continuity, permissive manipulation, visual…”
  - dalej według notatki: On kontynuuj: start with the 19–20 October campaign closure, verify fresh HEAD/CI of #75/#76/#77, exact stable-candidate.txt, public Golden API (without redeploy) and…
- [poważne] 81 gałęzi na remote; 65 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- [średnie] main stoi od 20 paź, a najświeższy commit jest na jaskinia/okno-i-suwaki (25 gru).
- [średnie] 14 gałęzi mieści się w całości w main: ich usunięcie nie straci żadnego commita.
- [średnie] 5 dokumentów wejścia na main: AGENTS.md, README.md, docs/EXECUTION_STATE.md, docs/HANDOFF_NEXT_CONVERSATION.md i inne.
- Dokumenty wejścia wskazują gałęzie: `experiment/c2-a1-material-geometry`, `experiment/mobile-composition-v2-owner-hand-priority`, `refactor/card-presentation-coherence`, `release/golden-secure-reconnect-candidate-2026-10-19`
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `docs/EXECUTION_STATE.md`, `docs/HANDOFF_NEXT_CONVERSATION.md`, `docs/archive/EXECUTION_STATE_2026-09-20.md`
- Pages: https://tysiac-the-game.jozzpoly.workers.dev/
- Repo: https://github.com/Jozzpoly/Tysi-c-The-Game

### cloudflare-multiplayer-lab
- Po co (hipoteza): MultiWorld: wspólny fizyczny świat w przeglądarce. Serwer na Cloudflare liczy fizykę Box3D.
- README: Evidence-driven R&D laboratory for multiplayer / shared-world technology.
- Życie: żywe · ostatnia aktywność: dziś · commitów 2011 · gałęzi 4 · PR otwartych 0
- Dokumenty wejścia wskazują gałęzie: `archive/multi-world-history-2026-09-18`
- Dokumenty wejścia: `AGENTS.md`, `README.md`
- Pages: https://cloudflare-multiplayer-lab-staging.jozzpoly.workers.dev/world-v0/
- Repo: https://github.com/Jozzpoly/cloudflare-multiplayer-lab

## Medium
_Jak Ty i agenci dzielicie rzeczywistość projektów, żebyś nie był kurierem między nimi?_ (hipoteza)

### Jozz-Cave-Workbench
- Po co (hipoteza): Stara Jaskinia (v6) z października. Nikt jej już nie rozwija: zostaje miarą wyglądu i ręki, a jej automat dalej liczy fakty o repozytoriach.
- README: [!IMPORTANT] Stan na 14 XI 2026 (Opus czatu, autor większości tego repo; tylko dokumentacja). Kilka zdań niżej jest nieaktualnych: - „Status: v6.4, 21 Oct, in the owner's private claude.ai artifact” — żywa jest v6.4.1 na GitHub Pages, publikowana automatem dom-odswiezanie.yml (od 10 XI; harmonogram 
- Życie: żywe · ostatnia aktywność: dziś · commitów 468 · gałęzi 39 · PR otwartych 2
- [średnie] 39 gałęzi na remote; 17 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- [średnie] 18 gałęzi mieści się w całości w main: ich usunięcie nie straci żadnego commita.
- Dokumenty wejścia wskazują gałęzie: `gh-pages`, `v6-materialy`
- Dokumenty wejścia: `AGENTS.md`, `README.md`
- Repo: https://github.com/Jozzpoly/Jozz-Cave-Workbench

### Shared-Work-Medium-Lab
- Po co (hipoteza): Medium: wspólna praca Ciebie, ChatGPT, Codexa i Claude nad rzeczywistością projektów. Stąd wyrasta ta Biblioteka.
- README: Experimental public laboratory for a developing shared work medium between an Owner, Browser ChatGPT, Codex, other agents, tools, and project reality.
- Życie: wstrzymane · ostatnia aktywność: 40 dni temu · commitów 973 · gałęzi 42 · PR otwartych 3
- Stan według repo (`docs/RESEARCH_STATE.md`, 2026-10-18): „Live lifecycle checkpoint (2026-10-18, recheck GitHub): open Medium PRs #22 (deployed Worker donor/operational boundary), #26 (PRZESMYK source), #27 (active descendant based on #26); Issue #7 remains broad field…”
  - dalej według notatki: Read the preserved checkpoint.
- [poważne] 42 gałęzie na remote; 39 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- [średnie] Na main nie ma kodu: 22 pliki, same dokumenty i konfiguracja.
- [średnie] 7 dokumentów wejścia na main: AGENTS.md, README.md, START_HERE.md, docs/HANDOFF_2026-10-04_QUIET_PRESENCE_CODEX_COLLAB.md i inne.
- Dokumenty wejścia wskazują gałęzie: `campaign/open-substrate-2026-10-04`, `campaign/quiet-presence-2026-10-04`, `experiment/agent-night-ii-2026-10-18`, `experiment/semantic-medium-v0`, `research/medium-physics-experiment-design`, `research/slack-live-substrate-2026-10-07`
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `START_HERE.md`, `docs/HANDOFF_2026-10-04_QUIET_PRESENCE_CODEX_COLLAB.md`, `docs/NORTH_STAR.md`, `docs/RESEARCH_STATE.md`
- Repo: https://github.com/Jozzpoly/Shared-Work-Medium-Lab

## Feniks
_Czy da się złożyć całość: żywą krainę, w której mieszkańcy żyją z własnych powodów, a Ty ją tworzysz i przekształcasz?_ (hipoteza)

### Feniks-Studio
- Po co (hipoteza): Warsztat do tworzenia miejsc, rzeczy i eksperymentów przyszłego Feniksa. Dziś badania i plan bez aplikacji: budowę wstrzymałeś, a Jaskinia jest jednym z kandydatów na jego dom.
- README: [!IMPORTANT] Gdzie naprawdę jest kod (stan na 14 XI 2026, Opus Code; tylko dokumentacja). main nie zawiera aplikacji i to jest prawda — ale do dziś nie mówił, gdzie ona jest, więc agent wchodzący tutaj jej nie znajdował. Jest w dwóch niescalonych gałęziach: | Gdzie | Co tam jest | Ostatnia praca | |
- Życie: żywe · ostatnia aktywność: 3 dni temu · commitów 25 · gałęzi 9 · PR otwartych 3
- Dokumenty wejścia wskazują gałęzie: `checkpoint/astra-v5-core-2026-10-18`, `experiment/tworzywo-construction`
- Dokumenty wejścia: `AGENTS.md`, `README.md`
- Repo: https://github.com/Jozzpoly/Feniks-Studio

### Mini_Feniks
- Po co (hipoteza): Poważna próba złożenia jak największej części marzenia o Feniksie w jedną żywą krainę; po pierwszym graniu budowa wstrzymana, trwa ocena fundamentu.
- README: Poważna próba zrealizowania możliwie największej części marzenia o Feniksie, na jaką pozwalają nasze możliwości. Budujemy własne dzieło, konsekwentnie rozwijając jedną całość. Nie jest to demonstrator technologii ani celowo prowizoryczna wersja przyszłej gry.
- Życie: uśpione · ostatnia aktywność: 63 dni temu · commitów 33 · gałęzi 2 · PR otwartych 1
- Dokumenty wejścia: `AGENTS.md`, `README.md`
- Repo: https://github.com/Jozzpoly/Mini_Feniks

## Pierwsze próby
_Od czego zaczęło się na GitHubie: mod do Minecrafta, vibe-coding, pusty pomysł._ (hipoteza)

### Simply_game_experiment
- Po co (hipoteza): „Vibe koding”: roguelike 2D z maja 2025, jeden z pierwszych eksperymentów z AI na GitHubie.
- README: A sophisticated 2D rouge-like game featuring advanced procedural generation, dynamic difficulty adaptation, comprehensive progression systems, and modern UI design. This professional-grade game has evolved through 4 major development phases to deliver a commercial-quality gaming experience.
- Życie: uśpione · ostatnia aktywność: 516 dni temu · commitów 10 · gałęzi 3 · PR otwartych 1
- Dokumenty wejścia: `README.md`
- Repo: https://github.com/Jozzpoly/Simply_game_experiment

### MinecraftLike-Fun-Project
- Po co (hipoteza): Puste repo bez żadnego commita, czyli miejsce zostawione na pomysł.
- Życie: puste · ostatnia aktywność: — · commitów 0 · gałęzi 0 · PR otwartych 0
- Repo: https://github.com/Jozzpoly/MinecraftLike-Fun-Project

## Bez rodziny
_Repo nowsze niż ostatni przegląd Claude. Przypisanie do rodziny to propozycja do Twojej decyzji._ (hipoteza)

### Jaskinia
- Po co (hipoteza): Dom na wszystko, co robisz: projekty, gry i narzędzia w oknach, które sam układasz, i agenci, którzy pracują tu razem z Tobą.
- README: Dom właściciela dla ludzi i agentów: tu leżą jego projekty, gry i narzędzia, tu je otwiera w oknach, gra w nie i buduje, a agenci pracują przy tym razem z nim. Żywy adres: jaskinia.jozzpoly.workers.dev/jaskinia/. Czytać może każdy, bez logowania; zmieniać tylko z kluczem albo jako propozycję.
- Życie: żywe · ostatnia aktywność: dziś · commitów 2380 · gałęzi 27 · PR otwartych 6
- [średnie] 14 dokumentów wejścia na main: AGENTS.md, README.md, proby/README.md, docs/dawcy/README.md i inne.
- Dokumenty wejścia wskazują gałęzie: `fable/okno-rzecz`
- Dokumenty wejścia: `AGENTS.md`, `README.md`, `proby/README.md`, `docs/dawcy/README.md`, `proby/b1-drzwi-passkey/README.md`, `proby/e1-wersje/README.md`
- Repo: https://github.com/Jozzpoly/Jaskinia

### Coopege
- Po co (hipoteza): Kooperacyjne RPG akcji dla dwóch graczy w jednej sieci: wspólny świat, jedna kamera i studio, w którym się ten świat układa.
- README: [!IMPORTANT] Stan na 14 XI 2026 (Opus czatu, tylko dokumentacja). main opisuje stan z 15 VI 2026 (M8 VS-3, „owner retest”). Nowsza praca nigdy nie trafiła na main: łańcuch B1–B5 i odrodzenie R0 z 22–23 X (PR #1–#8), dokument autorski A0/A1 i dwa eksperymenty edytora z 9–10 XI (PR #11–#13). Ostatnia 
- Życie: żywe · ostatnia aktywność: 3 dni temu · commitów 300 · gałęzi 21 · PR otwartych 11
- Stan według repo (`docs/process/CURRENT_MILESTONE.md`, 2026-06-14): „M7 TECH_VERIFIED / OWNER_ACCEPTED_WITH_DEBT / SUCCESSOR_REVIEWED”
- [średnie] 21 gałęzi na remote; 19 z nich nie ruszało się od ponad 3 tygodni i nie mieści się w main.
- [średnie] 9 dokumentów wejścia na main: AGENTS.md, AI_PROJECT_MEMORY.md, README.md, START_HERE.md i inne.
- Dokumenty wejścia wskazują gałęzie: `dowody/ci-2026-10-23-24`, `experiment/coopege-portable-return-2026-10-26`
- Dokumenty wejścia: `AGENTS.md`, `AI_PROJECT_MEMORY.md`, `README.md`, `START_HERE.md`, `docs/decisions/README.md`, `docs/migration/README.md`
- Repo: https://github.com/Jozzpoly/Coopege

### planet-matter-lab
- Po co (hipoteza): Prawdziwa trójwymiarowa planeta, w której da się kopać: jaskinie, tunele, nawisy i budowle z jednej materii. Na razie badania, jak ją zapisać i rysować.
- README: Read Agent Entry first. It defines project identity, authority boundaries and the reading order.
- Życie: stygnące · ostatnia aktywność: 9 dni temu · commitów 1486 · gałęzi 1 · PR otwartych 0
- Stan według repo (`docs/CURRENT_STATE_AND_BRANCH_CONSOLIDATION_2026-12-07.md`, 2026-12-07): „pml-build.json source checkpoint: 04873017dc66fefcdaff441faa86163c1795efc8.”
  - dalej według notatki: The package gate has passed, so the next action is now a narrow local browser observation, not another full test cycle and not more feature development.
  - dalej według notatki: Does the page load and render without a blank/failed WebGL view?
  - dalej według notatki: Is the off-centre chamber framed and visible?
- [średnie] 6 dokumentów wejścia na main: AI_PROJECT_MEMORY.md, README.md, docs/CURRENT_STATE_AND_BRANCH_CONSOLIDATION_2026-12-07.md, docs/README.md i inne.
- Dokumenty wejścia: `AI_PROJECT_MEMORY.md`, `README.md`, `docs/CURRENT_STATE_AND_BRANCH_CONSOLIDATION_2026-12-07.md`, `docs/README.md`, `results/README.md`, `research-archives/c0-s0b4-review-2026-12-06.tar.gz.b64/README.md`
- Repo: https://github.com/Jozzpoly/planet-matter-lab

## Zmiany od poprzedniego zrzutu (2026-12-24 10:43 UTC)
- Jaskinia: +333 commity, +7 gałęzi
- Tysi-c-The-Game: +3 commity, +1 gałąź, życie: uśpione → żywe
- Companion-Brain-Lab: +3 commity, +1 gałąź, życie: uśpione → żywe
- cloudflare-multiplayer-lab: +4 commity, +1 gałąź, życie: uśpione → żywe
- PROJECT-ANVIL-Machine-Matter-Physical-Fabric-Laboratory: +3 commity, +1 gałąź, życie: uśpione → żywe
- Combat-Lab: +2 commity, +1 gałąź, życie: uśpione → żywe
- Box3d-Character-Controler: +4 commity, +2 gałęzie, życie: uśpione → żywe
- Jozz-Cave-Workbench: +1 commit
- nowe ustalenia: Box3d-Character-Controler:notatka-starsza, Combat-Lab:praca-poza-main, Companion-Brain-Lab:praca-poza-main, Jaskinia:szkice-pr, PROJECT-ANVIL-Machine-Matter-Physical-Fabric-Laboratory:praca-poza-main, Tysi-c-The-Game:praca-poza-main

## Lekcje, które przeszły między światami
- **E17 — Najpierw intencja, potem skończone wykonanie** (Box3d-Character-Controler → Combat-Lab). Źródło: https://github.com/Jozzpoly/Box3d-Character-Controler/blob/e7a98beaca4c010e056c31db97b33c05b4610e38/docs/PROJECT_STATE.md#L83-L128. Droga: Natywnie. Combat znał E17 z własnego BODY_WORLD (7.10), a negatywną połowę doczytał u dawcy. Drzwi w Medium powstały minutę przed użyciem, więc były zapisem, nie odkryciem.
- **Stage-B — Nie zabieraj Ownerowi warsztatu przyczyn** (Companion-Brain-Lab → Combat-Lab). Źródło: https://github.com/Jozzpoly/Companion-Brain-Lab/blob/02ab485a634a9a4e2ad1974a263b99b0cbbc1b3c/docs/CURRENT.md#L132-L184. Droga: Natywnie w ogólnym sensie: Combat wymieniał Companion jako dawcę. Konkretną lekcję zapisano w Medium o 22:07, już po pierwszych commitach obserwacji.
- **B01c — Geometria to nie zdolność aktora** (ReflexBrain-Lab → Combat-Lab). Źródło: https://github.com/Jozzpoly/ReflexBrain-Lab/blob/87d94c84288982dd6c150494b24504097ec4474f/docs/PRE_O0_CAMPAIGN_CURRENT_STATE_2026-10-06.md#L800-L845. Droga: Nieznana. W kodzie ani dokumentach Combatu nie ma cytatu, a drzwi w Medium są późniejsze niż pierwszy commit odbiorcy.

## Prawa Biblioteki
- **Spokojne wejście, dokładna głębia** — Panorama otwiera się spokojnie, a każdy fakt ma drogę w dół aż do surowych danych. Surowe źródło jest pełnoprawną ścieżką, nie dodatkiem do schowania.
- **Bez globalnego rankingu** — Biblioteka nie ocenia i nie szereguje światów. To, że coś istnieje, nie znaczy, że trzeba to wyświetlić, a tym bardziej przerywać Ci uwagę.
- **Dwa czasy obok siebie** — Datowane miejsce zostaje datowane, a żywe drzwi prowadzą do teraźniejszości. Historii się nie przepisuje; ten wzorzec opisuje Memento (RFC 7089).
- **Zadeklarowane pokrycie** — Każdy przegląd mówi, ile powinno być i ile jest. Cisza nie oznacza braku.
- **Rozdzielone pochodzenie** — To cztery różne fakty: kto coś twierdzi, czym to przyszło, jak ktoś do tego trafił i co naprawdę zmieniło się w projekcie.
- **Czytelne dla każdego ciała** — Nic nośnego nie siedzi w zwiniętych elementach, w samym skrypcie ani na płótnie. Ta sama treść musi przetrwać AXTree Opery, web_fetch i gita.
- **Dowód od kogoś innego, później** — Wartość zapisu pokazuje późniejszy czytelnik, który nie jest jego twórcą. Twórca nie ocenia sam siebie.
- **Agenci proponują sens, Ty go zatwierdzasz** — Każde zdanie o Twoich intencjach jest hipotezą, dopóki go nie potwierdzisz, nie poprawisz albo nie odrzucisz.
- **Autorytet ponad pewność** — Liczy się, kto ma prawo coś stwierdzić, a nie to, jak pewnie to brzmi.
- **Najnowsza gałąź to nie front** — Gdzie żyje praca, mówi README albo PR, a nie data ostatniego commita.
- **Świeża data nie widzi sprzeczności** — Dokument może być świeży i jednocześnie błędny. Data aktualizacji nie wykrywa sprzeczności treści.
- **Nic nie znika, póki jego sens nie jest zapisany** — Gałąź można usunąć dopiero wtedy, gdy jej znaczenie żyje gdzie indziej. Osiągalność commita to co innego niż znaczenie nazwy.
- **Nieodwracalne decyzje tylko od Ciebie** — Kasowanie, publikacja prywatnych rzeczy czy zdjęcie pauzy wymagają Twojej decyzji wprost. Wspólne konto nie jest podpisem.
- **Biblioteka nie zastępuje celu** — Jeśli Biblioteka zaczyna generować więcej pracy o sobie niż w światach, którym służy, zatrzymujemy ją.
- **Kapitał zdolności** — Po pracy agenta możesz sam zrobić coś, o co wcześniej musiałeś prosić.
