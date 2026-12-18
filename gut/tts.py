import json,base64,subprocess
t=("Leute, die immer sagen: Mir geht's gut. "
"Wie geht's dir? Gut. Alles okay? Klar. Sicher? Ja, wirklich. "
"Fünf Nachrichten. Und sie antworten: Bin nur müde. "
"Sie wollen niemandem zur Last fallen. "
"Also lächeln sie. Und tragen alles allein. "
"Außen ist alles ruhig. Innen tobt ein Sturm. "
"Mit der Zeit merkt keiner mehr, wenn es ihnen wirklich schlecht geht. "
"Forscher zeigten: Wer ein Gefühl in Worte fasst, beruhigt den Alarm im Gehirn. "
"Schon ein ehrlicher Satz kann helfen. "
"Das ist keine Schwäche. Das ist Mut. "
"Und wenn dich das nächste Mal jemand fragt, wie es dir geht …")
body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"de","voice_settings":{"stability":0.5,"similarity_boost":0.8}})
r=subprocess.run(["curl","-s","-X","POST","https://api.elevenlabs.io/v1/text-to-speech/8RvzgBluJfMz6LXU0nj6/with-timestamps?output_format=mp3_44100_192","-H","xi-api-key: proxy-managed","-H","Content-Type: application/json","-d",body],capture_output=True)
d=json.loads(r.stdout)
if "audio_base64" not in d: print(d); raise SystemExit(1)
open("/home/user/kopfsache-kanal/gut/stimme/voll.mp3","wb").write(base64.b64decode(d["audio_base64"]))
json.dump({"text":t,"alignment":d["alignment"]},open("/home/user/kopfsache-kanal/gut/stimme/voll.json","w"),ensure_ascii=False)
print(len(t),"Zeichen", len(t.split()),"Wörter")
