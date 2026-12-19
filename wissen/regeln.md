# Regeln (jedes Video)

## Einstieg – die ersten 2 Sekunden entscheiden
- **Max. 5 Wörter, GROSSBUCHSTABEN**, Schlüsselwort rot. Beispiel: „DEIN HANDY HAT NICHT VIBRIERT.“
- **Kein „Psychologie sagt“.** Direkt mit der Aussage starten.
- **Gefühl/Situation, die jeder kennt** („Du …“) – keine Gesundheits-Fakten als Einstieg.
- **Ab Bild 1:** Text + **große** Figur sichtbar, Stimme startet bei 0,0 s, sofort Bewegung und Geräusch (z. B. Vibrieren).

## Aufbau
Aussage → Alltagssituation → Studie mit Quelle im Bild → Entlastung („Du bist nicht …“) → Teilen/Folgen.
Alle 1–2 s eine neue visuelle Aktion. Keine leeren Momente, keine unnötigen Pausen.

## Länge
- **15–25 s** (seit 16.12.; bei 32 s schauten nur 4,4 % bis zum Ende). Sprechertext ca. 45–50 Wörter.
- Stimme nicht zu schnell (Nutzer fand Spotlight-Erstfassung zu schnell → Tempo 90 %).

## Stil
- Schwarz, weiße Strichfiguren, **Rot #ff4a4a als einzige Akzentfarbe**, Inter 800/900.
- Untertitel Wort für Wort unten (y≈1395).
- 1080×1920, 30 fps, −14 LUFS.

## Stimme
Eigene Stimme „Kopfsache Erzähler“ `8RvzgBluJfMz6LXU0nj6`, eleven_v3, de, stability 0.5, similarity 0.8. Zahlen als Wörter sprechen, im Bild als Ziffern.

## Ton / Soundeffekte (seit 16.12., Wunsch des Nutzers: „mehr Mühe“)
- **Jedes Geräusch gehört zu einer sichtbaren Aktion** (Tür → Tür-zu, Laufen → Schritte, Buch → Umblättern, Haken → Ding, Folgen-Tipp → Tippen + Ding, Nacht → Grillen).
- **Nicht jeder Szenenwechsel bekommt ein Wusch.** Wusch-Varianten abwechseln (swish1/swish2), leise (~0,12–0,14), vor ruhigen Momenten bewusst Stille.
- **Kein Geräusch-Knall auf einem Schlüsselwort** der Stimme – in Sprechpausen legen (Wortzeiten aus `build/woerter.json`).
- Neue Geräusche: am Anfang Stille wegschneiden, auf −1 dB Spitze angleichen, Hüllkurve messen (manche ElevenLabs-Ergebnisse sind fast stumm → neu erzeugen).
- Vorlage: `tuer/mix.py` (jede Zeile kommentiert).

## Inhalt
- Fakten nur aus echten Studien, Quelle im Bild. Nichts diagnostizieren. Nie Selbstverletzung zeigen.

## Qualität vor dem Schicken
ffprobe, Lautheit, verify-playback, Transkription der fertigen MP4, Standbilder alle 0,5 s ansehen.

## Posting-Plan (Entscheidung 16.12.)
- **2 Videos am Tag:** ab 20.12. **17:00 und 20:00** deutscher Zeit (vorher 12 + 19; Wechsel wegen Online-Aktivität laut Windsor, Nutzer bestätigt 19.12.). Jedes Video **auch auf YouTube Shorts** (läuft dort besser).
- Serien-Ende passend zum Slot: Mittags-Video → „Heute Abend: …“, Abend-Video → „Morgen: …“.
- Nach 1 Woche prüfen: mehr Follower/Aufrufe pro Tag als vorher? Sonst zurück auf 1 pro Tag.

## Follower (nächster Test – höchste Priorität)
- Serien-Nummer („Dein Kopf erklärt #…“) und Ende mit „Morgen: … Folge, damit du's nicht verpasst.“
- Folgen-Karte (`followCard()` in `tuer/szene.html`) früh bei ~3 s **und** groß am Ende. Vorlage für Serien-Folgen: Ordner `tuer/`.
- **Themen-Entscheidung (Nutzer, 19.12.):** Nach den fertigen Videos (#7, Teil 2, Teil 3 Hilfe) **mehr Gefühls-Themen** statt Fakten-Themen. Grund: Gefühls-Videos haben auf TikTok und YouTube die meisten Likes, Teilungen und Follower (Ignorieren, Hör auf dich, Einsamkeit); Fakten-Videos wie „Stimme“ laufen schwach.
- **Studien-Regel gelockert (Nutzer, 19.12.: „Scheiß mal auf Studien, was geht viral“):** Eine Studie ist **nicht mehr Pflicht**. Ziel ist „Das bin ich“-Gefühl (Leute, die …). ABER: Wenn das Video etwas als Fakt behauptet („Forscher zeigten …“, Zahlen), muss es stimmen. Weiterhin nichts diagnostizieren, keine Selbstverletzung zeigen.
- **Vor JEDER Credit-Ausgabe fragen (Nutzer, 19.12.):** Auch kleine Beträge (z. B. 5 vidIQ-Credits für eine Suche) erst nennen und auf „Ja“ warten. Eine Frage wie „Hast du nicht Credits?“ ist KEIN OK zum Ausgeben. Kostenlos (Tages-Credits holen, Windsor, PubMed) darf ohne Frage.
- **Posten bis 24.12.: 2 pro Tag** (Nutzer, 19.12.), 17:00 + 20:00. Am 24.12. auswerten: läuft das 2. Video des Tages schwächer oder ist es dem Nutzer zu viel → auf 1 pro Tag. Plan: 20.12. #7 Melden + Teil 2 Komplimente, 21.12. 17:00 Rucksack + 20:00 Overthinking.
