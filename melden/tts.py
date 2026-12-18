import json,base64,subprocess
t=("Du denkst an jemanden … aber du schreibst nicht. "
"Weil du denkst: Nach so langer Zeit? Das ist komisch. "
"Der andere freut sich eh nicht. "
"Forscher zeigten: Wir unterschätzen, wie sehr sich andere freuen, wenn wir uns melden. "
"Je überraschender, desto größer die Freude. "
"Eine kurze Nachricht reicht. Also schreib einfach. "
"In Teil zwei: Warum du Komplimente nie aussprichst. "
"Folg mir, damit du's nicht verpasst.")
body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"de","voice_settings":{"stability":0.5,"similarity_boost":0.8}})
r=subprocess.run(["curl","-s","-X","POST","https://api.elevenlabs.io/v1/text-to-speech/8RvzgBluJfMz6LXU0nj6/with-timestamps?output_format=mp3_44100_192","-H","xi-api-key: proxy-managed","-H","Content-Type: application/json","-d",body],capture_output=True)
d=json.loads(r.stdout)
if "audio_base64" not in d: print(d); raise SystemExit(1)
open("/home/user/kopfsache-kanal/melden/stimme/voll.mp3","wb").write(base64.b64decode(d["audio_base64"]))
json.dump({"text":t,"alignment":d["alignment"]},open("/home/user/kopfsache-kanal/melden/stimme/voll.json","w"),ensure_ascii=False)
print(len(t),"Zeichen", len(t.split()),"Wörter")
