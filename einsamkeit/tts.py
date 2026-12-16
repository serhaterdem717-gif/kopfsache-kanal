import json,base64,subprocess
t=("Einsamkeit ist ähnlich ungesund wie Rauchen. "
"Du sitzt am Wochenende allein zu Hause. Keine Nachricht. Niemand fragt, wie es dir geht. "
"Forscher haben hundertachtundvierzig Studien mit über dreihunderttausend Menschen ausgewertet. "
"Das Ergebnis: Wer wenig enge Kontakte hat, stirbt im Schnitt früher. Der Effekt ist ähnlich groß wie beim Rauchen. "
"Wenn du dich einsam fühlst, stimmt nichts mit dir nicht. Dein Körper sagt dir nur: Du brauchst Menschen. "
"Schick das jemandem, der das gerade braucht.")
body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"de","voice_settings":{"stability":0.5,"similarity_boost":0.8}})
r=subprocess.run(["curl","-s","-X","POST","https://api.elevenlabs.io/v1/text-to-speech/NlRO8ABjJNJNYaRaLiPJ/with-timestamps?output_format=mp3_44100_192","-H","xi-api-key: proxy-managed","-H","Content-Type: application/json","-d",body],capture_output=True)
d=json.loads(r.stdout)
if "audio_base64" not in d: print(d); raise SystemExit(1)
open("/home/user/kopfsache-kanal/einsamkeit/stimme/voll.mp3","wb").write(base64.b64decode(d["audio_base64"]))
json.dump({"text":t,"alignment":d["alignment"]},open("/home/user/kopfsache-kanal/einsamkeit/stimme/voll.json","w"),ensure_ascii=False)
print(len(t),"Zeichen")
