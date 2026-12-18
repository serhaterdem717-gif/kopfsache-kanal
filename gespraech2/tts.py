import json,base64,subprocess
t=("Leute, die nach Gesprächen alles nochmal durchgehen. "
"Warum hab ich das gesagt? War ich zu laut? Sie fand mich bestimmt komisch. "
"Nachts im Bett läuft das Gespräch nochmal. Und nochmal. Und nochmal. "
"Dann schreibt sie: Hat voll Spaß gemacht! Und sie denken trotzdem: Das sagt sie nur so. "
"Mit der Zeit sagen sie lieber ab. Damit es gar nicht erst peinlich wird. "
"Forscher zeigten: Nach einem Gespräch mögen uns andere mehr, als wir glauben. "
"Dein Kopf sucht nach Fehlern. Die anderen hatten einfach eine gute Zeit. "
"Das ist keine Schwäche. Dein Gehirn will nur dazugehören. "
"Und wenn du das nächste Mal nach Hause gehst und denkst …")
body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"de","voice_settings":{"stability":0.5,"similarity_boost":0.8}})
r=subprocess.run(["curl","-s","-X","POST","https://api.elevenlabs.io/v1/text-to-speech/8RvzgBluJfMz6LXU0nj6/with-timestamps?output_format=mp3_44100_192","-H","xi-api-key: proxy-managed","-H","Content-Type: application/json","-d",body],capture_output=True)
d=json.loads(r.stdout)
if "audio_base64" not in d: print(d); raise SystemExit(1)
open("/home/user/kopfsache-kanal/gespraech2/stimme/voll.mp3","wb").write(base64.b64decode(d["audio_base64"]))
json.dump({"text":t,"alignment":d["alignment"]},open("/home/user/kopfsache-kanal/gespraech2/stimme/voll.json","w"),ensure_ascii=False)
print(len(t),"Zeichen", len(t.split()),"Wörter")
