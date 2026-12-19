import json,base64,subprocess
t=("Du denkst: Coole Jacke! … aber du sagst nichts. "
"Weil du denkst: Das ist komisch. Der findet das unangenehm. "
"Forscher zeigten: Wir unterschätzen, wie sehr sich andere über ein Kompliment freuen. "
"Und überschätzen, wie peinlich es ist. "
"Wer es ausspricht, fühlt sich danach selbst besser. "
"Also sag es einfach. Schick das jemandem, der das hören sollte. "
"Teil drei: Warum du nie um Hilfe bittest. Folg mir.")
body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"de","voice_settings":{"stability":0.5,"similarity_boost":0.8}})
r=subprocess.run(["curl","-s","-X","POST","https://api.elevenlabs.io/v1/text-to-speech/8RvzgBluJfMz6LXU0nj6/with-timestamps?output_format=mp3_44100_192","-H","xi-api-key: proxy-managed","-H","Content-Type: application/json","-d",body],capture_output=True)
d=json.loads(r.stdout)
if "audio_base64" not in d: print(d); raise SystemExit(1)
open("/home/user/kopfsache-kanal/kompliment/stimme/voll.mp3","wb").write(base64.b64decode(d["audio_base64"]))
json.dump({"text":t,"alignment":d["alignment"]},open("/home/user/kopfsache-kanal/kompliment/stimme/voll.json","w"),ensure_ascii=False)
print(len(t),"Zeichen", len(t.split()),"Wörter")
