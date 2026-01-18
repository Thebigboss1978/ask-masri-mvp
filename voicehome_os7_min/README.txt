VOICE OS7 — MIN PACKAGE (VoiceHome + Injection)

FILES:
1) index.html        = VoiceHome (runs voice session)
2) widget.js         = drop-in injection script (opens VoiceHome in iframe)
3) voice.pack.json   = dialect pack + behavior knobs (editable)

USAGE (local):
- serve folder as static site (any http server)
- open: http://HOST/index.html?key=YOUR_GEMINI_KEY
- for dialect pack from Drive: add &packUrl=URL_TO_JSON

INJECT into any site:
<script src="http://HOST/widget.js" data-voicehome="http://HOST/index.html" data-pack="http://HOST/voice.pack.json" data-label="𓂀"></script>
