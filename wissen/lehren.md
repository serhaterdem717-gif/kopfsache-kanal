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

## Von Geldverstehen (17.12., vidIQ-Analyse viraler Strichfiguren-/Psychologie-Videos) – VERMUTUNGEN, noch nicht bei uns getestet
- **Einstieg „LEUTE, DIE …“** (Das-bist-du): z. B. „PEOPLE WHO SPEND HOURS BUILDING FAKE SCENARIOS“ 3,4 Mio. – Strichfigur im Bett, Gedankenblase, Klavier = unser Stil.
- **Bild 1 braucht ein helles, weiß GEFÜLLTES Element in der Mitte** – dünne Linien auf Schwarz wirken im Feed leer. Text und Bild zeigen dasselbe.
- **Alle 1–2 s ändert sich etwas** (Pose, Zahl, Icon). Figur mit klaren Posen: zeigen, Hand am Kinn, schockiert, jubeln.
- **Entlasten statt belehren:** „Das ist keine Schwäche, das ist dein Gehirn.“ (1 Mio.) → wird an Partner/Freunde geschickt.
- **Folgen-Aufforderung kurz vor der Auflösung** („Bevor ich dir sage, warum: folg mir.“), nicht nur am Ende.
- **Aufforderungen:** Kommentar-Wort („Schreib JA, wenn das stimmt“), gezielt teilen („Schick das jemandem, der …“), Schlussfrage mit Meinung.
- **Formate:** TOP-5-Liste mit leeren Plätzen ab Bild 1; Serien zum Selbst-Einordnen (Mittelkind, Bindungstypen); Dreier-Steigerung; Endlosschleife (letztes Bild = erstes).
- **Wachstum kommt durch EINEN Treffer** → anpinnen + sofort Fortsetzung. Viel posten allein hilft nicht (6×/Tag-Kanal bleibt klein) → unseren 2×/Tag-Plan nach einer Woche an Zahlen prüfen.
- **Bio als Grund zu folgen:** „Folge für alle Teile 👇“ (+ ggf. Zähler) – macht der Nutzer selbst.
- Länge bleibt 20–25 s, solange der Kanal klein ist.

## Follower-Plan (18.12.)
Im Video: (1) Folgen-Aufforderung kurz VOR der Auflösung („Bevor ich dir sage, warum: folg mir.“), (2) Serie „Teil X kommt morgen“, (3) Kommentar-Wort („Schreib JA, wenn du das kennst“), (4) gezielt teilen („Schick das jemandem, der …“).
Profil (Nutzer): (5) Bio „🧠 Dein Kopf erklärt – jeden Tag ein Teil / 👇 Folge für alle Teile · 2/1000“, Zähler aktualisieren, (6) bestes Video anpinnen (derzeit #1 Türschwelle).
Planung: (7) bricht ein Video aus → sofort Fortsetzung + anpinnen.

- stick() hat jetzt Posen: think (Hand am Kinn), shock (Hände hoch), cheer (jubeln), point (zeigt). Vorlage für neue Videos: `gespraech/` (mit bubble() = weiß gefüllte Sprechblase).
- TTS verschluckt manchmal kurze Sätze („Folg mir“) – nach jeder Stimme mit scribe gegenprüfen; Fehlendes einzeln nachsprechen und einsetzen, Wortzeiten dann aus scribe übernehmen.

## Selbst angeschaut (18.12., vidIQ watch, 3 virale Videos) – BEOBACHTET
Videos: @yourmindexplaineddaily „fake scenarios“ (3,7 Mio, 62 s), „go silent“ (2,7 Mio, 58 s), @neuroshock.de „weinen bei Streit“ (1 Mio, 56 s, deutsch).
- **Länge 55–62 s**, nicht 20–25 s. Sie halten das durch Tempo: Szenenwechsel alle 1,5–3 s, dazwischen alle ~1 s eine Mini-Animation (Zahl tickt, Icon poppt, Stempel, Text).
- **Figuren GEFÜLLT weiß** (nicht nur Linien), Nebenfiguren **grau**. Gesichter minimal: Punkte, Strich-Mund, schräge Brauen.
- **Farben mit Bedeutung:** Schwarz = echte Welt/allein, Weiß = Hauptfigur, **Gold = Gedanken/Gefühle/Fantasie**, Rot = Schmerz/Konflikt/Ablehnung („DISMISSED“-Stempel).
- **Hook:** „PEOPLE WHO …“ + sehr konkretes, privates Verhalten + Bild mit Gegensatz (allein im Dunkeln ↔ leuchtende Fantasie). neuroshock: Frage-Hook „Warum fangen manche Menschen … an?“.
- **Alltags-Elemente überall:** Chat mit „Gesehen vor 2 Jahren“, Musik-Player mit Zähler 246→248, Uhr 1:47, Runden-Zähler, 5 ungelesene Nachrichten, Zeitstrahl Tag 9 → 2 Jahre.
- **Steigerung:** von harmlos → ernst (Freunde absagen, alles in sich hineinfressen). Studie mit hochzählendem Zähler („84 Frauen“).
- **Ton: 100 % Entlastung + Tiefe.** Ende ist ein ruhiger, fast poetischer Satz („Manchmal sagen Tränen das, wofür Worte nicht reichen“).
- **KEIN Call-to-Action** in allen drei. Kein Folgen, kein Kommentieren. Geteilt wird, weil „das bin ich“.
- **Perfekter Loop** bei beiden yourmind-Videos: letzte Szene = erste Szene.
- **Ton:** ruhiges Lo-Fi-Piano + knackige leise Geräusche auf jeder Bewegung (Klick, Tick, Stempel, Whoosh).
- **Themen sind tiefer** als unsere: Einsamkeit, Rückzug, Fantasiewelten, Weinen. Unsere sind eher lustige Alltags-Fakten.

Was bei uns fehlt: gefüllte Figuren, Gold als Gefühlsfarbe, Alltags-UI, Steigerung ins Ernste, ruhiges tiefes Ende, Loop.
Widerspruch zu Vermutungen: Länge (dort 55–62 s) und CTA (dort keiner). → Testen: ein Video im 45–55-s-Stil ohne harte CTA, nur ganz am Ende leise „Folge für mehr“.

## Von Psychodoc (18.12., TikTok @psychodoc105 – eigener Kanal, Thema Beziehungen, Lila statt Rot)
- Psychodoc ist ab 17.12. festgelegt: **Beziehungen** (Bindungstypen, Red Flags, Streit), Zielgruppe 18–30 vor allem Frauen, Strichfiguren mit Lila `#b26bff`. Arbeitet im Repo `geldverstehen`, Branch `claude/psychodoc`, Ordner `Psychodoc/` (Vorlage `bindung1/`, aus `gespraech/`).
- BINDUNG #1 „3 NACHRICHTEN. 0 ANTWORTEN.“: großes Chat-Handy mit 3 gefüllten Nachrichten ab Bild 1 (Alltags-UI) + Studie Patel, Mahar & Webster 2022 (PubMed 35085449: Ängstlich Gebundene wünschen mehr Nachrichten, antworten schneller). Zahlen noch offen.
- **Technik:** `sfx_basis/pop.mp3` hat nur −21,6 dB Spitze und `benachrichtigung.mp3` −13 dB → mit Lautstärke 0,16–0,22 praktisch unhörbar. Pop braucht ~1,7, Benachrichtigung ~0,7. Vor dem Mischen immer `volumedetect` auf alle Effekte.
- **Ohne Beschleunigen auf 24 s:** 59 Wörter, eleven_v3, `schnitt.py` mit MAXP 0.35 / RAND 0.15 / TEMPO 1.0 → 26,5 s Rohstimme wird 24,1 s. Scribe-Prüfung fehlerfrei.
- **Sound-Lautstärke (18.12., Hinweis von Psychodoc, nachgemessen):** sfx_basis/pop.mp3 hatte nur −21,6 dB Spitze und benachrichtigung.mp3 −13 dB, die anderen Sounds ~−1 dB. Dadurch waren Pops in #3 v2, #4 v2, #5 und #6 kaum hörbar. Beide Dateien auf −1 dB Spitze angehoben, #5 und #6 neu gemischt (die YouTube-Versionen von #5/#6 haben noch die leisen Pops). Regel: neue Sounds vor Nutzung mit volumedetect prüfen und auf ~−1 dB Spitze bringen.

## Eigene Zahlen Sekunde für Sekunde (19.12., Windsor Retention, 10 Videos) – BEOBACHTET
Noch schauen (% der Zuschauer) bei Sekunde 1 / 2 / 3 / 5 / 10:
- alle Videos ähnlich: **~75 % / ~57 % / ~46 % / ~32 % / ~18 %**. Bester Start: #3 v2 Fotos (61 % bei 2 s, 50 % bei 3 s), Gefühle-Video 13.12. (59 %/50 %).
- **Die Hälfte ist nach 3 Sekunden weg, ein Viertel schon nach 1 Sekunde.** → Das erste Bild + erste Wort entscheiden fast alles. Unser Bild 1 (Titel-Text + Chip „DEIN KOPF ERKLÄRT“) wirkt evtl. wie Text-Folie. Testen: sofort Bewegung/Gesicht/Aktion ab Bild 0, Titel kleiner, Chip weg.
- **„Folg mir“ mitten im Video kostet Zuschauer:** #4 v2 Stimme fällt von 30 % (8 s) auf 18 % (10 s) genau bei der Folgen-Karte; #3 v2 Fotos 31 % → 17 % (8–12 s). → Folgen-Aufforderung mitten im Video streichen (passt zu den viralen Vorbildern ohne CTA). #5 v2 und #6 haben sie schon nicht mehr.
- Kommentare (15 in 14 Tagen): meist Emojis 🥺❤️🥰, „Kennt man zu gut“, „Ja“. Persönliche Erfahrungen („…wenn dich hunderte beleidigen“, „Jungs bekommen selten Komplimente“) bei Gefühls-Themen. Ein Spott-Kommentar „erklärt, dass Wasser nass ist 💀“ → zu offensichtliche Fakten wirken banal; lieber überraschende Wendung oder Gefühl.

## Warum wir bei ~700 Aufrufen hängen (19.12. nachts, 10 TikTok-Videos, Windsor + Algorithmus-Quellen 2026)
- **Decke ~700 bei JEDEM Video** = TikTok-Testgruppe. Ausbruch nur, wenn die erste Gruppe stark reagiert. Laut Buffer/Hootsuite/SocialPilot 2026: zuerst Wiedergabezeit + Ganz-geschaut-Rate (erste 3 s), dann **Teilen** und **Speichern**, dann Kommentare, zuletzt Likes.
- **Ganz geschaut** ist unsere größte Schwäche: 22–27 s Videos 6–10 %, 32–40 s Videos nur 1–5 %. → **Ziel 20–30 s**, nichts über 30 s.
- **Teilen ≈ 0** (0–5 pro Video). Bestes Teil-Video hatte „Schick's jemandem, der …“ in der Beschreibung (3). → Jedes Video so bauen, dass man es **jemandem schicken will** („Leute, die …“ = man denkt an eine Person) + Teil-Aufruf in Beschreibung und am Ende („Schick das jemandem, der …“).
- **Profilaufrufe = 0 bei allen** → niemand schaut ins Profil. Follower kamen nur bei „Teil X kommt …“ (#1, #2 je 2). → Serien-Versprechen bleibt der einzige Follower-Hebel, den wir haben.
- Speichern 4–15: höher bei Gefühls-Themen. Ein „Merk dir das“-Satz könnte Speichern erhöhen (Test).
- **Achtung Eigen-Likes (19.12.):** Nutzer liked Videos selbst + mit 3 eigenen Accounts (= 4 unechte Likes). #4 v2 Stimme hat also nur **6 echte Likes** bei 515 Aufrufen (1,2 %). Like-Zahlen bei Auswertung immer um diese abziehen. Empfehlung: damit aufhören – TikTok erkennt Accounts auf demselben Gerät, und Fake-Interaktion kann der Reichweite schaden.
- **TikTok: Kommentare anpinnen geht nicht mehr** (Nutzer, 19.12.). Stattdessen: Frage in die Beschreibung, Nutzer schreibt selbst den ersten Kommentar, Frage als Text am Videoende.

## Stufe 1 – Komplett-Stil (ab 19.12., Vorlage `kompliment/`)
Jedes neue Video: **20–30 s** · Titel + Neugier in Bild 0 · **Kamera-Ruck pro Untertitel-Block** (`PUNCH`, abwechselnd 1,00/1,07 – wirkt wie schnelle Schnitte, alle ~1,5–2 s) · Szenenwechsel alle 2–4 s · am Ende gesprochen „Schick das jemandem, der …“ + „Teil X: …“ + „Folg mir“ · **Frage als Text am Ende** (Kommentare) · Schleife zurück zu Bild 0. Beschreibung: Teil-Aufruf + Frage.
Nur der **Einstieg** wird einzeln getestet (A/B), alles andere ist fest.

## Publikum + Uhrzeiten (Windsor, 19.12.)
- Follower: **70 % Männer**, 28 % Frauen. Alter: 25–34 = 40 %, 18–24 = 23 %, 35–44 = 19 %.
- Online-Aktivität (Stunde vermutlich UTC): Spitze 17–19 UTC (63–66), 14–16 UTC (56–59), 11–12 UTC nur 46–53. → in deutscher Zeit am besten **ca. 17–20 Uhr**, 12 Uhr eher schwach. Vorschlag: ab 20.12. **17:00 + 20:00** statt 12 + 19 (Test).
- Herkunft der Aufrufe: 86–95 % „Für dich“, 3–11 % über das Profil, Follow-Feed 0 %. Profilseite wird also doch besucht (Feld „Profilaufrufe“ bei Windsor bleibt leer).
- Aktuelle Bio: „🧠 Dein Kopf erklärt – jeden Tag ein Teil / 👇 Folge für alle Teile · 188/1000“.

## YouTube-Stand 19.12. 03:30 (Windsor youtube)
- Beste YouTube-Shorts sind die alten **Gefühls-Videos**: „Ignorieren“ 1.789 Aufrufe, Ø 63 % geschaut, **12 Teilungen, 3 Abos**; „Hör auf dich“ 1.529, 12 Teilungen, 2 Abos; „Einsamkeit“ 1.213, 56 %. Fakten-Videos (Tür, Nachts, Fotos) ~1.100 Aufrufe, aber 0 Teilungen/Abos (Analytics noch nicht nachgeladen).
- „Leute, die ihre Stimme hassen“ nach 8,5 h nur 26 Aufrufe → zu früh zum Urteilen (YouTube testet Shorts oft erst nach 1–2 Tagen breit), aber Stimme war auch auf TikTok das schwächste Like-Video (Fakten-Thema). Am 20.12. nochmal prüfen.
- Lehre: Auf YouTube bringen **Gefühls-Themen Teilungen und Abos** – deckt sich mit TikTok. Weiter Gefühls-Themen.
- **Werbung (Nutzer, 19.12.):** Der Sprung 103 → 177 Follower am 11.12. kam durch ein **beworbenes Video** (bezahlt). Diese 74 sind keine organischen Follower – sie schauen weniger und springen eher ab. Organisch kommen ~0–4 pro Tag. Bei Auswertungen 11.12. als Ausreißer behandeln.

## Was gerade viral geht (19.12., vidIQ Outlier-Suche, 2× 5 Credits, Okt–Dez 2026) – BEOBACHTET
- **Bild-Metapher ohne Stimme, nur Musik, 13–30 s:** Nägel = harte Worte (112 Mio, IG), Ziegelsteine des Lebens (2,8 Mio), Treppe mit Eigenschafts-Schildern (5,1 Mio), Steine schieben (1,5 Mio), Freundeskreis schrumpft 18→70 (8,9 Mio TikTok, 13 s). → **billig für uns (keine Stimme = 0 ElevenLabs).**
- **„Je länger …, desto …“-Kreislauf:** „Je länger du zu Hause bleibst, desto schwerer rauszugehen“ (735k, DE, 36 s), „Je länger single, desto …“ (4,6 Mio).
- **Beziehung / Männer & Gefühle dominieren DE:** „Wenn ein Mann … Nähe fehlt“ (1,4–1,5 Mio, 3D), „Warum er sich wie ein Kind benimmt“ (1 Mio, Strichfiguren, DE). Unser Publikum ist 70 % männlich → Männer-Gefühle-Blick passt (Beziehung allgemein ist Psychodoc-Thema).
- **Anxious/Avoidant-Bindung** überall (14,9 Mio, 8,9 Mio).
- **Rückzug/still werden, wenn verletzt** (2,9 Mio + 3,3 Mio) – schon besetzt, nicht kopieren.
- Längere Erklär-Videos (55–80 s) mit ruhiger Stimme gehen auch – aber nur mit hohem Tempo.

## Vergleich: @mindcorner.org (Kollege des Nutzers, Screenshot 19.12.) – BEOBACHTET
- 31,5 Tsd. Follower, 693 Tsd. Likes. Top-Videos: „Ohne vs. mit ANGSTSTÖRUNG“ 23,4 Tsd. Likes, „NACHTS NICHT ABSCHALTEN“ 5,4 Tsd., „HEIMLICH MIT DEPRESSION“ 3,4 Tsd., „5 Sätze, die eigentlich HILFERUFE sind“.
- **Themen mit Suchbegriff:** Depression, Angststörung, hochfunktionale Depression – Wörter, nach denen Leute auf TikTok SUCHEN. Unsere „Leute, die …“-Titel sucht niemand.
- **Titelbild immer gleich gebaut:** kleine farbige Zeile oben („Was kaum jemand merkt“, „Dein Kopf um 02:47“) + RIESIGER Titel in 2 Zeilen + farbiger Strich darunter. Sofort lesbar, wiedererkennbar.
- **Bunte Figuren + farbige Räume** (Blau/Lila, Nachtfenster) statt Schwarz.
- **Formate:** „Ohne vs. mit …“-Vergleich, „5 Sätze, die eigentlich …“-Liste.
- **Beschreibung beginnt mit Marken-Hashtag + Suchbegriff:** „#mindcorner Angststörung im Alltag: …“. Eigener Name taucht in der TikTok-Suche auf.
- Für uns: Suchbegriffe in Titel/Beschreibung/Bild, festes Titelbild-Muster, „Ohne vs. mit“ testen. Bei Erkrankungs-Themen: beschreiben, wie es sich anfühlt, NIE diagnostizieren, Hinweis auf Hilfe.

## Mindcorner GENAU analysiert (22.12., vidIQ watch, 25 Credits) – BEOBACHTET
Profil @mindcorner.org, letzte 10 Videos: Top 507k (Alltag mit/ohne Depression, Splitscreen), 428k (5 Anzeichen, dass du dich selbst verloren hast), 421k (Was depressive Menschen heimlich machen), 87k (Dark Empath). ALLE 61–68 s lang (über 1 Minute!). Postet 1–2/Tag.
- **KEINE KI-Bilder:** flache 2D-Vektor-Animation (Flat Design), wie per Code gebaut. Runde Köpfe, Punkt-Augen, einfache Körper; zweiter Stil: Cut-out-Puppen mit schwarzer Kontur.
- **Farben:** dunkles Nachtblau/Lila, warme Akzente (Fenster gelb/orange), Themenfarbe pro Typ (Gold, Blau, Crimson).
- **Splitscreen „OHNE X“ (grün) / „MIT X“ (rosa)** mit Trennlinie, Akku-Anzeige oben rechts (88 % vs 14 %), „SITUATION 1/2/3“-Tag, Schlagwort-Pillen (1–3 Wörter: „AUFSTEHEN“, „SCHLUMMERN 3x“).
- **UI-Elemente:** echte Chat-Blasen, Benachrichtigungen, Fortschrittsbalken („Vertrauen 12 % → 98 %“), Infokarten „TYP 1 VON 3“ im Dark-Card-Design, Badge „Jonas stummgeschaltet“.
- **Schnitt:** Narzisst-Video Bildwechsel alle 1–2,5 s, Punch-in-Zooms, Whip-Pans; Splitscreen-Video pro Situation ~15 s mit Wisch-Übergang.
- **Untertitel:** 1–3 Wörter, groß, fett, weiß mit schwarzer Kontur, unteres Drittel.
- **Ton:** Männerstimme, ruhig, empathisch/leicht mysteriös. Musik Lofi/Ambient (Cello/Klavier) bzw. dunkler Synth-Bass. SFX: Whoosh bei Wechsel, Pop/Klick bei Text, Wecker, Chat-Ton, dumpfer Aufprall.
- **Hook 0–3 s:** Titel sofort + Neugier-Lücke („Die gefährlichste Person im Raum ist nicht der Narzisst…“).
- **Ende:** Entstigmatisierung + Hilfe (Telefonseelsorge 0800 111 0 111), CTA-Frage mit Nummern („Welche Situation kennst du? 1, 2 oder 3“), „+ FOLGEN“, „Du bist nicht allein“.
- **Beschreibung:** 1. Zeile Satz + 🖤, dann SUCHBEGRIFF-ZEILEN untereinander („was tun depressive menschen heimlich / anzeichen depression alltag / …“), dann Hashtags.
- Für uns: Code-Animation reicht (0 Bild-Credits)! Länge >60 s, Splitscreen „Ohne vs. mit“, UI-Elemente, Suchbegriff-Zeilen.
- **Neues Standard-Format (Nutzer, 23.12.):** Mindcorner-Aufbau, aber 25–30 s und im EIGENEN Kopf-Welt-Stil (türkiser Kopf, Innenleben, Karaoke gelb). Keine Kreide-Figur (das ist seine). Aufbau: Hook mit Suchbegriff 0–3 s · 3 Anzeichen à ~7 s (Behauptung + Bild-Vergleich / „Nicht weil …, sondern weil …“) · Wendung 1 Satz · Kommentar-Frage „1, 2 oder 3?“. ~75–85 Wörter, Stimme ~450 Credits. Vorlage: erschoepft/ (szenen.js, fx.py, text.txt mit {MARKEN}).
- **FESTE REGEL (Nutzer, 23.12.): Vor JEDEM Video erst 5 Hooks vorschlagen**, den stärksten wählen + begründen, dann Skript + Bildplan + Kosten zeigen und auf OK warten. Nie direkt bauen. (Hatte ich beim Kurzformat-Vorschlag vergessen.)
- **Vor dem Hook-Vorschlag IMMER `wissen/videos.md` nach Thema/Hook durchsuchen** (Nutzer, 23.12.): „Du bist nicht faul“ hatten wir schon (13.12., 65 Aufrufe, Ø 2,7 s) – ich hatte es übersehen und für Erschöpfung wieder vorgeschlagen. Keine Hooks/Themen doppelt.
- **„Genau wie er“ heißt GENAU wie er (Nutzer, 23.12.):** gleicher Aufbau, gleiche Qualität, gleiche Art Bilder (echte KI-Clips, nicht Code-Formen). Nichts selbst umdeuten oder billiger machen. Geht etwas nicht oder kostet es, VORHER klar sagen und fragen – nie still eine eigene Version bauen.

## Echte virale Daten (vidIQ-Outlier-Suche, 24.12., 5 Credits)
15 deutsche Psychologie-TikToks mit 37–890× mehr Views als sonst (letzte 30 Tage):
- **10 von 15 sind BEZIEHUNGS-Themen** (Partner, Mann/Frau, Freundschaft). Fakten-Themen wie „Gehirn-Trick“ tauchen NICHT auf.
- **Hook-Formel:** „Wenn er/sie [kleine Alltags-Sache] macht…“ / „Ein Mann, der [X]…“ – kleine Geste, große Bedeutung.
- **Zum Weiterschicken gemacht:** „Schick ihm das und schau, was er antwortet.“ → Shares.
- **Strichfiguren/2D reichen:** @menschen_code, @erfolgs.handbuch, @zwischenuns27, @liebeoderschwachsinn sind einfache 2D/Strichfiguren. Unser Stil ist nicht das Problem, das THEMA ist es.
- Länge meist 45–90 s, ruhige Stimme + Musik, Untertitel. Sogar eine 5-s-Textliste („Lies Punkt 3 zweimal!“) ging viral.
- Beispiele: @psy.purple Rücken kraulen 859K · @konozlaachab Rücken massieren 830K · @hypernava 720K · @decodedbrain.us Cute Aggression 484K · @erfolgs.handbuch „Wer schreibt zuerst?“ 231K.
- **Neuer Standard (Nutzer, 24.12.: „viel besser“):** ca. **1 neues Bild pro Sekunde** (Depression V2: 30 Shots in 28 s), Figuren bewegen sich IMMER (laufen, setzen, sacken zusammen, winken), Kamera fährt ständig, Wisch-/Zoom-Übergänge, große Schlagwörter. Vorlage: `leer/szenen.js` (Shot-Liste SH = [Start, Funktion, Kamera, Übergang]).
- **Farben passend zum Gefühl (Nutzer):** traurige Themen NUR dunkles Blau/Grau/gedämpft, keine fröhlichen Farben; Hoffnung höchstens als schwaches warmes Licht am Ende.
