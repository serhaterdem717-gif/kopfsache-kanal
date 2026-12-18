# START – Wissen für den Kanal „kopsache“ (TikTok) / „Psychodoc“ (YouTube)

Dieser Ordner ist das Gedächtnis von Claude für diesen Kanal. Er ist **nicht** für den Nutzer zum Lesen gedacht.
Ziel: Mit jedem Video besser werden. **Lies alle Dateien hier, bevor du etwas baust.**

| Datei | Inhalt |
|---|---|
| [[regeln]] | Was jedes Video erfüllen muss (Stil, Einstieg, Länge, Stimme, Qualität) |
| [[videos]] | Jedes Video mit Datum, Aufbau und Zahlen |
| [[lehren]] | Was funktioniert und was nicht – mit Belegen aus den Zahlen |
| [[ideen]] | Themen-Vorrat, sortiert nach Erfolgschance |
| [[studien]] | Geprüfte Quellen für Fakten im Bild |
| `UEBERGABE_KOPFSACHE.md` | Technik: Stimme, Skripte, Render-Pipeline, Prüfung |

## Zahlen selbst abrufen (seit 16.12.)
- Plugin **Windsor.ai for Social Media** ist verbunden: `tiktok_organic` Konto „Kopsache“ (id `_0004OauXgPsycXyiMl4sQrSWQN07IxBwBC3`) und `youtube`.
  Erst `get_fields`, dann `get_data`. Statistiken also selbst holen, statt auf Screenshots zu warten. Posten nur nach ausdrücklicher Zustimmung.
- Plugin **vidIQ** ist installiert, aber noch kein Kanal verbunden.

## Pflege-Routine (immer einhalten)

1. **Neues Video gebaut** → Eintrag in [[videos]] (Thema, Länge, Einstieg, Aufbau, Kosten, Ordner).
2. **Nutzer schickt Statistiken** (Screenshot) → Zahlen in [[videos]] eintragen, mit den anderen Videos vergleichen,
   Erkenntnis in [[lehren]] schreiben (mit Zahl als Beleg). Wenn eine Lehre sich mehrfach bestätigt → in [[regeln]] übernehmen.
3. **Neue Studie verwendet** → in [[studien]] eintragen.
4. **Neue Themenidee** → in [[ideen]]; verbrauchte Ideen dort abhaken.
5. Danach committen und pushen (siehe Git in der Übergabe-Datei).

Lehren nie aus einem einzigen Video zu Regeln machen. Unterscheiden: bestätigt (≥ 2 Videos) / Vermutung.

## Nutzer in Kürze

- Arbeitet nur am iPhone, schreibt sehr kurz. Antworten: einfaches Deutsch, kurz, keine langen Optionslisten.
- Deutsche Uhrzeit. Bei „Stop“ sofort aufhören.
- Credits immer nennen; teure KI-Bilder/Videos nur nach Rückfrage.
- Nie „fertig“ sagen, bevor die MP4 exportiert **und** geprüft ist.
- Beim Posten erinnern: TikTok „KI-generierte Inhalte“, YouTube „veränderte oder synthetische Inhalte“.
- Beschreibung + Hashtags immer in einem Code-Block liefern (zum Kopieren).

## Verbindungen (Stand 17.12.)
- **Windsor.ai** ist verbunden mit TikTok „Kopsache“ (tiktok_organic) und YouTube (youtube). Statistiken kann Claude selbst abrufen (`get_data`), ohne Screenshots. Posten ginge auch (`tiktok_organic_create_video_post`, `youtube_upload_video`), aber nur nach ausdrücklichem OK des Nutzers für jedes Video. Vorher prüfen, ob sich der KI-Hinweis über die Schnittstelle setzen lässt.
- **vidIQ:** YouTube „Psychodoc“ verbunden (seit 17.12., Kanal-ID UCCGve_e-42oUiz1rwog8YOg). TikTok „Kopsache“ ebenfalls verbunden (kann posten – nur mit OK des Nutzers).
- **PubMed** (seit 17.12.): Studien vor dem Bauen hier prüfen (Autor, Jahr, Abstract). Savitsky 2001 bestätigt: PMID 11474724, DOI 10.1037//0022-3514.81.1.44. Reine Psychologie-Studien sind nicht immer drin → dann Websuche.
- **Posten über vidIQ** (`vidiq_social_post_draft_create` → Nutzer-OK → `vidiq_social_post_publish`): TikTok mit `isAiGenerated: true`, öffentlich, Kommentare an, Musik-Bestätigung (Nutzer hat am 17.12. „ja zu allem“ gesagt). YouTube kann den KI-Hinweis **nicht** setzen → Nutzer erinnern, ihn in YouTube Studio zu setzen. Kostenloser vidIQ-Plan: max. 3 YouTube-Uploads pro Tag.
- **Credits (19.12. 00:30):** vidIQ Free-Plan 150/Monat (Reset 16.01.), war auf 0 → **täglich gratis +20 abholen** (vidiq_daily_credits_claim, einmal pro UTC-Tag, ab 01:00 deutscher Zeit). YouTube-Veröffentlichen kostet keine vidIQ-Credits. ElevenLabs Creator: ~60.700 von 131.000 Zeichen übrig (Reset ~07.01.), ein Video ≈ 600–650 Zeichen.
