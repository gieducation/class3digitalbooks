# Natural voice setup (GI Class 3 Digital Books)

The web app now supports an optional secure Text-to-Speech (TTS) endpoint. The browser must **not** contain a Google Cloud service-account key or an unrestricted API key.

## Frontend configuration

Set this build-time variable in the deployment environment:

```env
VITE_TTS_API_URL=https://YOUR-SECURE-TTS-SERVICE/tts
```

If the variable is not set, the app keeps using the device's built-in speech engine.

## Endpoint contract

The app sends:

```http
POST /tts
Content-Type: application/json
Accept: audio/mpeg
```

```json
{
  "text": "Text to read aloud",
  "language": "te-IN",
  "speakingRate": 1
}
```

The endpoint must return MP3 bytes with an audio content type (for example, `audio/mpeg`). It should:
- Authenticate to Google Cloud Text-to-Speech using server-side Application Default Credentials.
- Accept only `te-IN` and `en-IN`; reject other language codes.
- Limit text length and request rate, and allow CORS only from the deployed app origin.
- Never return credentials or log children's personal data.
- Validate `speakingRate` against the app's supported values (0.5, 1, 1.5).

## Suggested child-friendly voice defaults

Use Google Cloud Chirp 3: HD voices:
- Telugu female: `te-IN-Chirp3-HD-Aoede` (also test Achernar / Autonoe before choosing a final voice).
- Indian English female: `en-IN-Chirp3-HD-Sulafat` (also test Vindemiatrix / Zephyr).

For synthesis, return MP3 and pass the requested speaking rate in the Cloud TTS audio configuration. Voice selection is server-side; do not accept arbitrary voice names from the browser.

## Important deployment note

This repository is a Vite static site deployed on GitHub Pages. GitHub Pages cannot run the secure TTS server. Deploy the endpoint separately (for example, on Google Cloud Run), store Google credentials in the server's service identity, then set `VITE_TTS_API_URL` in the Pages build workflow and rebuild the site.

Until the endpoint is deployed and that variable is configured, playback intentionally falls back to the existing device voice. The UI and the 0.5× / 1× / 1.5× speed control remain unchanged.
