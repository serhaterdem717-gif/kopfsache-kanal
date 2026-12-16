import json,base64,subprocess
t=("Du hast dich blamiert. Und keiner hat's gemerkt. "
"Du stolperst vor allen oder versprichst dich. Dein Gesicht wird heiß, und du glaubst, alle starren dich an. "
"In einer Studie mussten Studenten ein peinliches T-Shirt tragen. Sie dachten, die Hälfte würde es bemerken. In Wahrheit war es nur etwa ein Viertel. "
"Das nennt man den Spotlight-Effekt. Du stehst nicht im Rampenlicht. Die anderen sind viel zu sehr mit sich selbst beschäftigt. "
"Schick das jemandem, der das gerade braucht.")
body=json.dumps({"text":t,"model_id":"eleven_v3","language_code":"de","voice_settings":{"stability":0.5,"similarity_boost":0.8}})
r=subprocess.run(["curl","-s","-X","POST","https://api.elevenlabs.io/v1/text-to-speech/8RvzgBluJfMz6LXU0nj6/with-timestamps?output_format=mp3_44100_192","-H","xi-api-key: proxy-managed","-H","Content-Type: application/json","-d",body],capture_output=True)
d=json.loads(r.stdout)
if "audio_base64" not in d: print(d); raise SystemExit(1)
open("/home/user/kopfsache-kanal/spotlight/stimme/voll.mp3","wb").write(base64.b64decode(d["audio_base64"]))
json.dump({"text":t,"alignment":d["alignment"]},open("/home/user/kopfsache-kanal/spotlight/stimme/voll.json","w"),ensure_ascii=False)
print(len(t),"Zeichen")
