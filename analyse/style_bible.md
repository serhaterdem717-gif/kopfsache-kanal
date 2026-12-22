# Style Bible – Mindcorner (aus 3 Referenzen, 22.12.2026)

Mindcorner nutzt **zwei Bildstile**: **A = Splitscreen flat** (Ref. 1, 507k Aufrufe) und **B = Kreide-KI** (Ref. 2+3, 428k/421k). Skript-, Ton- und CTA-Regeln gelten für beide.

## FESTE REGELN (in allen 3 Videos)
- **Länge 62–65 s**, 9:16, 30 FPS.
- **Stimme:** Mann, ruhig, ernst/empathisch, **170–185 Wörter/Minute**, du-Ansprache (Ref. 3: „sie“).
- **Hook 0–3,5 s = Format + Suchbegriff:** „Alltagssituationen mit Depression“ / „5 Anzeichen dafür, dass …“ / „Dinge, die Menschen mit Depression heimlich tun …“.
- **Nummerierte Struktur:** 3 Situationen ODER 5 Punkte („Erstens …“). Pro Punkt: Behauptung (3 s) + Beispiel-/Bildsatz (3–4 s).
- **Erklärsatz-Muster:** „Nicht weil/aus X, sondern weil Y.“ (in allen 3).
- **Bildsprache-Vergleiche:** „Decke wie Blei“, „Duschen wie Bergbesteigung“, „Kopf wie in Watte“.
- **CTA letzte 3–5 s:** Kommentar-Frage („Welche Situation kennst du? 1, 2 oder 3“ / „Falls dich das beschreibt, schreib es in die Kommentare“) + Folgen.
- **Lautheit ca. −18 LUFS** (wir bleiben bei −14, TikTok gleicht an).
- **Dunkler Hintergrund**, eine Signalfarbe (A: Grün/Rosa, B: Rot).
- **Beschreibung:** 1 Satz + 🖤, dann 3–5 Suchbegriff-Zeilen, dann Hashtags.

## VARIABLEN
| | Stil A Splitscreen | Stil B Kreide-KI |
|---|---|---|
| Bilder | flache Vektorgrafik, per Code baubar | KI-Video-Clips, weiße Kreide auf Schwarz |
| Szenen | 3 Situationen à 12–15 s, darin alle 1–2 s neue Pille/Karte | 13–15 Clips à 3–5 s, Schwarzblende |
| Untertitel | keine, nur Schlagwort-Pillen | Karaoke 2 Zeilen mittig, aktuelles Wort roter Kasten |
| Hilfe-Hinweis | ja (Telefonseelsorge) | nein |
| Kosten für uns | nur Stimme (~800 Credits) | Stimme + 13 KI-Bilder/Clips |

## Skript-Formel (60–64 s)
| Sek. | Inhalt |
|---|---|
| 0–3,5 | Hook: Format + Suchbegriff („5 Anzeichen, dass …“) |
| 3,5–48 | 3 Situationen à 14 s ODER 5 Punkte à 8–9 s: Behauptung → Bild-Beispiel → „Nicht weil …, sondern weil …“ |
| 48–58 | Wendung/Ursache bzw. Entstigmatisierung („keine Schwäche“) + ggf. Hilfe |
| 58–64 | Kommentar-Frage + Folgen |

## Bildregeln
- **A:** BG #0d0b1f, Räume #3b2f9c→#241c6b, Panels 2× mit Radius 36, Trennband mittig: OHNE (grün #1f8f5a) / MIT (rosa #c2416b), Akku oben rechts (grün 88–90 % / rot 3–14 %), „SITUATION n“ roter Tag, Pillen 1–3 Wörter in Großbuchstaben, Chat-Karten wie echte Handy-UI.
- **B:** reines Schwarz #010101, weiße Kreide-/Bleistiftlinien, Schraffur, Strichmännchen: großer runder Kopf, riesige weiße Augen mit schwarzen Pupillen, Doppellinien-Körper; eine Metapher pro Satz (Spiegel, Treppe, Menge, Masken).
## Animationsregeln
- A: Kamera statisch, Pillen ploppen (Überschwinger ~0,3 s), Wisch zwischen Situationen, Farbe entziehen als Emotions-Effekt.
- B: jede Szene 3–5 s, leichter Zoom-in (≈ 3–5 %), Figur bewegt Augen/Kopf, Übergang Schwarzblende 0,2–0,3 s.
## Untertitelregeln (B)
- Schrift fett Sans-Serif (Inter ExtraBold), weiß, ~64 px bei 1080 Breite, 2 Zeilen, 4–6 Wörter, Mitte bei y ≈ 1100; aktuelles Wort mit rotem Kasten (#d01a1a, Radius 6).
## Tonregeln
- Männerstimme 175 WPM, Musik leiser Ambient-Teppich (~90 BPM) deutlich unter der Stimme, wenige Effekte (A: Wecker, Pops, Chat-Ton; B: fast keine).

## Wiederverwendbarer Bild-Prompt (Stil B)
```
White chalk and pencil sketch on pure black background, hand-drawn hatching, vertical 9:16. A simple stick figure with a big round head, huge white round eyes with black pupils, body drawn with double white lines. Scene: {SZENE}. Mood: {STIMMUNG}. Empty space in the middle for captions. No text, no color.
```
## Wiederverwendbarer Video-Prompt (Stil B, Bild-zu-Video)
```
Subtle animation of the sketch: the stick figure {BEWEGUNG}, eyes move slowly, slight camera push-in, chalk lines stay stable, black background, 4 seconds, no text.
```
## Das würde den Stil kaputt machen
- Bunte, süße 3D/Anime-Figuren in Stil B · helle Hintergründe · mehr als eine Signalfarbe
- Kurze 20-s-Videos ohne nummerierte Struktur · Hook ohne Suchbegriff
- Hektische Schnitte unter 2 s in Stil B · laute Musik über der Stimme · Wackelkamera
- Untertitel mit vielen Farben/Emojis · Witze bei ernsten Themen · Diagnosen („du hast Depression“)
