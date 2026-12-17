# Lehren

## Bestätigt (mehrere Videos)
- **Die ersten 1–2 Sekunden entscheiden.** Bei allen eigenen Videos größter Abbruch bei 0:01–0:02 (Geldverstehen, „Du bist nicht faul“, „Einsamkeit“).
- **Teurer Look bringt keine Aufrufe.** KI-Bilder (~2.500 Credits) → 65 Aufrufe; einfache Strichfiguren (~600 Credits) → 694. Der Strichfiguren-Stil ist richtig.
- **Alltagsgefühle schlagen Fakten.** Die besten Kanal-Videos sind Gefühle, die jeder kennt (ignoriert werden, Komplimente/Beleidigung, Nervosität).
- **Likes ja, Follower nein.** „Einsamkeit“: 58 Likes, 15 Speichern, 0 Follower. Inhalt gefällt, aber kein Grund zu folgen.
- **Dunkle, statische Bilder am Anfang verlieren** (KI-Version auf dem Handy fast schwarz).

- **Kurz + CAPS-Einstieg wirkt** (16.12.): Die zwei Videos mit kurzem CAPS-Einstieg haben die beste Bindung: „10 KOMPLIMENTE. 1 BELEIDIGUNG.“ (~31 %, 8,3 % ganz) und „DEIN HANDY HAT NICHT VIBRIERT.“ (33 %, 6,9 % ganz). Lange Satz-Einstiege („Zehn Komplimente. Eine Kritik.“ mit „Psychologie sagt“) nur 11 %.
- **Kürzer = mehr Bindung:** 22,5 s → 33 % vs. 32–36 s → 21–26 %.
- **Follower bleiben bei 0**, egal wie gut das Video läuft (alle 6 Videos). Das Problem liegt nicht am Einstieg, sondern am fehlenden Grund zu folgen → nächster Test: Serie/Fortsetzung.

## Vermutungen (noch testen)
- **Serie + frühe Folgen-Karte bringt erste Follower** (17.12.): #1 Türschwelle = 2 neue Follower nach wenigen Stunden, alle 6 Videos davor = 0. Erst 1 Video → noch keine Regel. Aber: Bindung von #1 nur 20 % (Ø 5,0 s) – schwächer als Phantom (33 %).
- **Alle Videos landen bei 460–700 Aufrufen**, keins bricht aus. Ø Wiedergabe überall nur 4–9 s → die meisten gehen in den ersten Sekunden. Ausbrechen kommt nur über bessere Bindung in Sekunde 0–3.
- **Folgen-Aufruf nur am Ende sieht kaum jemand** (nur 4–8 % schauen bis zum Ende). Darum Folgen-Karte mit Finger schon bei ~3 s zeigen. Test seit Serie #1 (Türschwelle).
- Serien-Nummer + „Morgen: …“-Ende bringt Follower.
- Profil (Name kopsache, Bio, Profilbild, angepinnte Videos) erhöht Follow-Rate.
- Posten gegen 20 Uhr.
- YouTube Shorts lohnt sich parallel (läuft dort besser).

## Technik-Lehren
- ElevenLabs-Soundeffekte kommen manchmal fast stumm zurück (3 von 14 am 16.12.) → immer Hüllkurve messen. Einfache Klicks lieber mit ffmpeg selbst bauen.
- Die Abtipp-KI schwankt bei einzelnen Wörtern („Nacht“/„Nachts“). Bei Abweichung erst die reine Stimme prüfen, bevor man die Geräusche verdächtigt.

- TikTok über vidIQ (17.12., #1): YouTube klappte sofort, TikTok blieb bei „reconciliationRequired – TikTok is still processing“ hängen (4 Versuche). Nicht erneut posten (Gefahr doppelt) – Nutzer muss in der App nachsehen. Windsor-TikTok-Daten sind gecacht (kein Refresh im Plan) → zum Prüfen ungeeignet.

## Was der Nutzer nicht mag
- Immer dasselbe Wusch-Geräusch bei jedem Bildwechsel („Gib dir mehr Mühe damit“, 16.12.).
- Zu schnelle Stimme. Lange Optionslisten. Viele Versuche/Fehler. Lange Wartezeiten ohne Fortschritt.
- Cartoon-/Spielzeugfiguren für Psychothemen.

- **17.12.: TikTok über vidIQ klappt nicht.** Bei #1 UND #2 blieb TikTok auf „reconciliationRequired“ hängen, nichts kam an. YouTube über vidIQ funktioniert. → TikTok postet der Nutzer selbst, YouTube kann ich einplanen.
- Zu langer Sprechtext lässt sich ohne neue Stimme kürzen: Satzstück aus `build/stimme.wav` schneiden (aselect) und `woerter.json` verschieben. TEMPO 0.97 statt 0.90 spart ~2 s.
- Ab #4: Folgen-Karte erst nach dem Einstieg (~7–8 s), damit die ersten Sekunden nur dem Haken gehören. Vergleich mit #1 (Karte bei 3 s) beobachten.

- **17.12. (Spotlight auf @psychodoc105):** 33 s + ruhiges erstes Bild → Abbruch bei 0:01, nur 1,6 % ganz. Bestätigt: lange Videos und Einstieg ohne Aktion verlieren auf TikTok (vgl. Einsamkeit 32 s / 4,4 %). Aber 10 % Likes und 1 Follower auf einem Konto mit 5 Followern. Vermutung.
- Der Nutzer hat **zwei TikTok-Konten**: @kopfsache12 („Kopsache“, verbunden) und @psychodoc105 („Psychodoc“, nicht verbunden). Immer fragen, auf welches gepostet wurde.
