JALONY AI ROBOT — MWONGOZO WA KUANZA

Kilichopo:
- Muonekano wa app unaofanya kazi kwenye Android na computer kupitia browser.
- Kupakia picha kutoka kwenye kifaa ili ionekane kama avatar.
- Speech-to-text kupitia microphone ya browser (hasa Chrome).
- Kusoma majibu kwa sauti kupitia sauti zilizopo kwenye kifaa.
- Chat ya maandishi na historia ya mazungumzo ya session.
- PWA starter (inaweza kuongezwa kwenye Home Screen).

MUHIMU:
Hii ni toleo la mwanzo (starter), si robot kamili iliyokwishaunganishwa na AI. Bila kuweka API key kwenye seva, app itaonyesha demo response. Picha ya avatar inabaki kwenye ukurasa wa browser; haipakiiwi kwenye server. Sauti na lugha zinazopatikana hutegemea browser/kifaa. Lipatikanapo, tumia Chrome na ruhusu microphone.

KUENDESHA KWENYE COMPUTER:
1. Install Node.js 18 au zaidi.
2. Fungua terminal ndani ya folder la jalony_ai_robot.
3. Andika: npm install
4. Weka API key kama environment variable (usiweke kwenye index.html):
   Windows PowerShell: $env:OPENAI_API_KEY="WEKA_API_KEY_YAKO"
   macOS/Linux: export OPENAI_API_KEY="WEKA_API_KEY_YAKO"
5. (Hiari) chagua model kwa kuweka OPENAI_MODEL; default ni gpt-4o-mini.
6. Andika: npm start
7. Fungua http://localhost:3000

KUWEKA MTANDAONI:
- Deploy folder hii kwenye hosting inayoweza kuendesha Node.js backend (si GitHub Pages pekee).
- Weka OPENAI_API_KEY kwenye Environment Variables za hosting.
- Tumia HTTPS ili microphone ifanye kazi kwenye simu.
- Fungua URL kwenye Chrome ya Android au computer, kisha chagua Install app / Add to Home Screen.

USALAMA NA MABORESHO:
- Usishiriki API key yako na mtu yeyote; usiiweke kwenye HTML au GitHub.
- Kwa matumizi ya production ongeza login, rate limiting, privacy policy, na ulinzi wa data.
- Sauti ya robot kwa sasa inatumia text-to-speech ya kifaa; avatar bado ni picha tuli, si uso unaosogeza midomo.
- Ili kupata uso unaozungumza kwa lip-sync, unahitaji huduma tofauti ya real-time avatar/video animation na integration yake.
- Speech recognition ya Kiswahili inaweza kutegemea msaada wa browser/device; kama haipatikani, tumia text input.
