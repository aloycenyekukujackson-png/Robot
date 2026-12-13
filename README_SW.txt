# JALONY AI ROBOT — REALTIME VOICE EDITION

Toleo hili linatumia OpenAI Realtime API kupitia WebRTC. Sauti ya robot inazalishwa moja kwa moja na AI; haitumii browser SpeechSynthesis. Browser inapeleka microphone audio na kupokea audio ya AI. Pia kuna text chat na transcript.

## Unachohitaji
- Node.js 20 au mpya zaidi (Node 22 LTS inapendekezwa).
- OpenAI API project yenye access/billing na API key.
- Chrome/Edge ya kisasa.
- Microphone.
- HTTPS kwenye hosting, au `http://localhost` kwa majaribio.

## Kuanza kwenye HP laptop (Windows 11)
1. Pakua na unzip folder `JALONY_AI_ROBOT_REALTIME`.
2. Install Node.js LTS kutoka https://nodejs.org/
3. Fungua PowerShell ndani ya folder.
4. Run: `npm install`
5. Nakili `.env.example` na uipe jina `.env`.
6. Fungua `.env` kwa Notepad, weka API key yako baada ya `OPENAI_API_KEY=`.
7. Run: `npm start`
8. Fungua Chrome na nenda `http://localhost:3000`.
9. Bonyeza **Anza mazungumzo**, ruhusu microphone, kisha ongea.

## Kuweka API key
Mfano wa `.env`:
`OPENAI_API_KEY=sk-proj-xxxxxxxx`
`OPENAI_REALTIME_MODEL=gpt-realtime-2.1`

Usiweke API key kwenye `index.html`, GitHub, picha, au ujumbe wa WhatsApp. Usinitumie API key hapa. API key inabaki kwenye server yako.

## Kuweka kwenye Android na kushare
App inahitaji backend ya Node.js inayopatikana kwa HTTPS. PWA pekee kwenye GitHub Pages haitoshi kwa sababu key lazima ibaki salama kwenye server.
1. Deploy folder hili kwenye hosting inayoruhusu Node.js server.
2. Weka environment variable `OPENAI_API_KEY` kwenye hosting dashboard (si ndani ya code).
3. Hakikisha domain inatumia HTTPS.
4. Fungua domain hiyo kwenye Chrome Android, ruhusu microphone, kisha Add to Home screen / Install app.

## Sauti
- `marin` na `cedar` ni sauti za AI zinazotolewa na Realtime API, si sauti za kifaa.
- Hizi si lazima ziwe lafudhi halisi ya Dar es Salaam. Prompt inaelekeza AI kuzungumza Kiswahili cha Bongo, lakini ubora wa lafudhi hutegemea uwezo wa voice model.
- Unaweza kubadilisha voice kwenye menyu ya app.
- Transcript ya sauti inaonyeshwa kwenye mazungumzo. Transcription ni msaada wa maandishi na inaweza kukosea baadhi ya maneno.

## Gharama na udhibiti
Realtime API inalipisha kulingana na matumizi ya audio/text na model husika. Angalia bei za sasa kabla ya matumizi: https://openai.com/api/pricing/
- Funga mazungumzo kwa kubonyeza **Maliza** ili kusitisha session na matumizi.
- Weka matumizi ya API chini ya uangalizi kwenye OpenAI Platform.
- Weka budget/usage alerts kwenye project yako.
- Usifungue endpoint hii kwa umma bila authentication, rate limits, na ulinzi wa ziada. Toleo hili ni starter ya mtu binafsi na linahitaji uimarishaji kabla ya matumizi ya public.

## Files
- `index.html` — UI, WebRTC microphone/audio, transcript na text chat.
- `server.js` — server inayounda session kwa kutumia API key salama.
- `.env.example` — mfano wa variable ya API key.
- `manifest.json`, `sw.js` — PWA.
