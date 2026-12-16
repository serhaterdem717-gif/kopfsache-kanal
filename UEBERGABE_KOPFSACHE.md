# Übergabe: Kanal „kopfsache“ (TikTok, bisher @ayranmafia) / YouTube „Psychodoc“

Stand: 16.12.2026. Diese Datei fasst alles zusammen, was ein neuer Chat wissen muss.

## Wer und wie

- Der Nutzer arbeitet nur am iPhone und schreibt kurz.
- Antworten auf **einfachem Deutsch** schreiben, kurz und ohne lange Optionslisten.
- Uhrzeiten in **deutscher Zeit** angeben.
- Bei „Stop“ sofort aufhören und nichts weiter starten.
- **Credits immer nennen.** Teure Dinge (KI-Bilder, KI-Videos) nur nach Rückfrage.
- Nie behaupten, ein Video sei fertig, bevor die MP4 exportiert **und** geprüft ist.
- Beim Hochladen erinnern: TikTok → „KI-generierte Inhalte“, YouTube → „veränderte oder synthetische Inhalte“.

## Kanal

- **TikTok:** @ayranmafia, soll umbenannt werden zu **kopfsache**. 181 Follower (Stand 15.12.).
  - Profilbild-Entwürfe liegen in `profilbild/`. Empfohlen ist `kopfsache_pb_2.png` (Kopf mit rot leuchtendem Gehirn).
- **YouTube:** Kanal **„Psychodoc“**. Läuft deutlich besser als TikTok.
  - „Ignorieren“: 1.700 Aufrufe in 2 Tagen, 54,7 % schauen weiter, im Schnitt 22 s bzw. 62,7 % angesehen.
  - „Hör auf dich“: 1.450 Aufrufe am ersten Tag.
- **Am besten laufen Alltagsgefühle, die jeder kennt:**
  - ignoriert werden
  - 10 Komplimente und 1 Beleidigung
  - Nervosität sieht man dir weniger an, als du glaubst
- Reine Gesundheits-Fakten (z. B. „Einsamkeit“) laufen vermutlich schwächer.

## Stil (genau so beibehalten)

- **Bild:** schwarzer Hintergrund mit leichtem Verlauf, weiße Strichfiguren und Linien, **Rot (#ff4a4a) als einzige Akzentfarbe**, mit Leuchten.
- **Überschrift:** groß oben (Inter 800), das Schlüsselwort in Rot.
- **Untertitel:** unten bei y≈1395, Wort für Wort. Gesprochene Wörter weiß, kommende grau, Schlüsselwörter rot.
- **Ablauf:** starke Aussage → Alltagssituation (Handy, Nachricht …) → Studie mit Quelle im Bild → „Du bist nicht …“ / „Mit dir stimmt nichts nicht“ → „Schick das jemandem, der das gerade braucht.“ + Herz, Pfeil, „+ Folgen“.
- **Länge:** 30–35 s, Format 1080×1920, 30 fps, Lautstärke −14 LUFS.

## Regeln des Nutzers

1. **Kein „Psychologie sagt“** am Anfang. Direkt mit der Aussage einsteigen.
2. **Der Anfang ist das Wichtigste.** Ab Bild 1 sind Text und Figur zu sehen, die Stimme startet bei 0,0 s, und es gibt Bewegung (Zoom, Rauch o. Ä.).
3. **Keine unnötigen Pausen.** `schnitt.py` kürzt Pausen über 0,3 s automatisch.
4. **Keine Fehler.** Vor dem Schicken alle 0,5 s ein Standbild prüfen: kein leerer Moment, nichts überlappt, Texte richtig geschrieben. Die Stimme per Transkription prüfen.
5. **Fakten nur aus echten Studien**, mit Quelle im Bild. Bei psychischen Themen nichts diagnostizieren und nie Selbstverletzung zeigen.

## Lehre aus „Einsamkeit“ (TikTok, 16.12.)

- 94,7 % der Aufrufe kamen über „Für dich“, TikTok hat das Video also verteilt.
- Trotzdem sprangen die meisten bei **0:02** ab. Im Schnitt wurden nur 21 % angesehen.
- **Gründe:**
  - Der Einstieg war ein Gesundheits-Fakt statt eines Gefühls, das man kennt.
  - Die Überschrift war zu lang (7 Wörter, 2 Zeilen).
  - Die Figur war zu klein.

**Daraus folgt für alle neuen Videos:**

1. **Einstieg mit maximal 5 Wörtern, in GROSSBUCHSTABEN**, wie „10 KOMPLIMENTE. 1 BELEIDIGUNG.“ (das bisher stärkste Video).
2. **Mit einem Gefühl oder einer Situation einsteigen, die jeder kennt** („Du …“). Die Studie kommt erst danach.
3. **Die Figur groß zeigen, mit sofortiger Aktion** in der ersten Sekunde (stolpern, rot werden, Handy vibriert).

## Stimme

- **Eigene Stimme „Kopfsache Erzähler“**, voice_id `8RvzgBluJfMz6LXU0nj6`. Am 16.12. entworfen, gehört nur diesem Konto. Deutscher Mann um die 35, tief, warm und ruhig. **Ab jetzt für alle Videos verwenden.**
- Die alte Stimme KonradKlar (`NlRO8ABjJNJNYaRaLiPJ`) kommt aus der öffentlichen Bibliothek, die können also auch andere nutzen. Nicht mehr verwenden.
- Modell `eleven_v3`, Sprache Deutsch.
- Zahlen im Sprechertext **als Wörter** schreiben. Im Bild stehen sie als Ziffern (`SHOW` in `szene.html`).
- Den ganzen Text **in einem Stück** erzeugen.
- **Wichtig:** Der Proxy-Weg in `tts.py` (`xi-api-key: proxy-managed`) gab am 16.12. „Invalid API key“ zurück. Was funktioniert, ist die ElevenLabs-Verbindung im Chat:
  1. `creative_generate_speech` mit `voice_id` von oben, `model_id: eleven_v3`, `generations_count: 1`. Kostet etwa 240 Credits für 75 Wörter.
  2. Einmal `creative_get_flow_run_status`. Das liefert die MP3-URL (`media[].url`, mit curl herunterladbar) **und die Wortzeiten** (`media[].words`).
  3. Aus den Wortzeiten `stimme/voll.json` im alten Format bauen (Zeichen gleichmäßig auf das Wort verteilen). Danach läuft `schnitt.py` wie gewohnt. Beispiel: `spotlight/stimme/voll.json`.
- **Nie einen echten Schlüssel** in Code, Repo oder Chat schreiben.
- Prüfung per Transkription: Der Proxy-Endpunkt hat dasselbe Schlüsselproblem. Bis das geht, mit den Wortzeiten von ElevenLabs gegen den Text prüfen.
- Pfade: Die Skripte erwarten `/home/user/kopfsache-kanal`. Falls anders geklont: `ln -sfn <Klon> /home/user/kopfsache-kanal`.

## Ein neues Video bauen

Vorlage ist der Ordner `einsamkeit/`. Kopiere ihn in einen neuen Ordner, z. B. `spotlight/`, und passe die Pfade in den Skripten an.

1. **`tts.py`:** Sprechertext eintragen und ausführen. Ergebnis sind `stimme/voll.mp3` und `voll.json` (etwa 500 Credits für etwa 75 Wörter).
2. **`python3 schnitt.py`:** kürzt die Pausen. Ergebnis sind `build/stimme.wav` und `build/woerter.json`. Das Skript gibt die Wörter mit Index und Zeit aus.
3. **`szene.html`:**
   - Szenen als Zeichenfunktionen schreiben und alles an Wortindizes festmachen (`ws(i)` = Startzeit von Wort i).
   - `KEY` = Wortindizes, die im Untertitel rot werden.
   - `PLAN` = Szenenstarts. Wechsel mit diagonalem Wisch-Übergang.
   - Bausteine: `stick()` (Posen stand/sad/sit/walk/hug, Stimmung sad/flat/smile), `headline()`, `chip()` (rote Marke wie „STUDIE“), `phone()`, `heart()`, `cigarette()`, `couch()`, `clock()`, `window_()`, `person()` (kleines Symbol), Regen, Zähler.
4. **Vorschau:** `node render.cjs vorschau 0 0.5 2 …` erzeugt PNGs in `build/`. Erst prüfen, dann rendern.
5. **Rendern:** `node render.cjs video` erzeugt `build/video_stumm.mp4` in etwa 5 Minuten.
6. **`python3 mix.py`:** mischt Stimme, Klaviermusik (`video_001/musik/klavier.mp3`), Soundeffekte und Lautheit (−14 LUFS) und erzeugt die fertige MP4. Die Zeitpunkte der Soundeffekte im Skript anpassen.
7. **Prüfen:**
   - Standbilder alle 0,5 s anschauen, z. B. mit `ffmpeg -vf "fps=2,…,tile=13x5"`.
   - Wiedergabe prüfen: `node -e "import('/home/user/kopfsache-kanal/tools/verify-playback.js').then(m=>m.verifyPlayback('DATEI').then(console.log))"`
   - Die Stimme der fertigen MP4 per Transkription prüfen.

Vorhandene Soundeffekte (neu am 16.12., per ElevenLabs `/v1/sound-generation` über den Proxy, ca. 7–80 Credits pro Stück, alle auf −1 dB Spitze, Stille am Anfang entfernt):
- `sfx_basis/`: tuer_zu (Knall bei ~0,15 s), schritte (Tritte bei 0,1/0,4/0,8 s), frage, tippen (kurzer Klick), ding, seite (Umblättern, Spitze bei ~0,35 s), vergessen (fallende Töne), swish1, swish2, puls (Herzschlag), grillen (6 s Nacht)

Ältere:
- `einsamkeit/sfx/`: herz, regen, tief (Einschlag für den Anfang), leer
- `sfx_basis/`: whoosh, pop, zaehler, benachrichtigung …

## Fertige Videos

- **Spotlight-Effekt** (`spotlight/`), 16.12. Länge 32,9 s, −14 LUFS, mit eigener Stimme. Die Stimme läuft mit 90 % Tempo (`TEMPO` in `schnitt.py`), Pausen erst ab 0,6 s gekürzt, Szenenwechsel 0,45 s. Der Nutzer fand die erste Fassung zu schnell. Datei `PSYCHODOC_SPOTLIGHT.mp4`, eine Reserve mit KonradKlar liegt als `PSYCHODOC_SPOTLIGHT_konrad.mp4` daneben. Der Schluss bleibt 2 s stehen.

- **Phantom-Vibration** (`handy/`), 16.12. Kurz: 22,5 s. Einstieg „DEIN HANDY HAT NICHT VIBRIERT.“ mit großer Figur und vibrierendem Handy ab Bild 1. Quelle: Drouin, Kaiser & Miller 2012 (89 % der Studierenden). Datei `KOPFSACHE_PHANTOM_VIBRATION.mp4`. Der Proxy-Weg in `tts.py` funktionierte an diesem Tag wieder.
- **Neue Regel:** Videos 15–25 s lang (bei „Einsamkeit“ schauten nur 4,4 % bis zum Ende).

- **Türschwellen-Effekt, Serie #1** (`tuer/`), 16.12. 24,7 s. Erste Folge der Serie „Dein Kopf erklärt“, mit Folgen-Karte bei ~3 s und „Morgen: …“-Ende. Datei `KOPFSACHE_TUERSCHWELLE.mp4`. `tts.py` (Proxy) und die Transkription über den Proxy (`/v1/speech-to-text`, `scribe_v1`) funktionierten.

- **Nachts denkst du daran, Serie #2** (`nachts/`), 24,8 s. Datei `KOPFSACHE_NACHTS.mp4`. Neuer Effekt `sfx_basis/ausloeser.mp3` (selbst gebaut mit ffmpeg, weil ElevenLabs stumm lieferte).

## Nächstes Video

**#3: „Warum du dich auf Fotos komisch findest“** – in #2 versprochen. Vorlage `nachts/` oder `tuer/`.

## Credits

Konto: ElevenLabs Creator. **Stand 16.12., 00:50 Uhr: noch 68.825 von 131.000 Credits übrig.** Neue Credits gibt es um den 7.1.2027.

| Was | Kosten |
|---|---|
| Stimme für ein Video (75 Wörter, v3) | ca. 240 |
| Stimme entwerfen (3 Proben) | einmalig, erledigt |
| KI-Bilder (krea-3, 2K) | ca. 300 pro Bild, nur nach Rückfrage |

## Git

- Repo: `serhaterdem717-gif/kopfsache-kanal`. Push auf `main`.
- Commit-Abschluss:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
  plus die `Claude-Session`-Zeile des aktuellen Chats.
- MP4-Dateien und `build/` sind in `.gitignore` und werden nicht hochgeladen.
