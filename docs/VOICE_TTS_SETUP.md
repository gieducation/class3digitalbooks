# Voice setup (GI Class 3 Digital Books)

The app uses the device's built-in speech engine for all generated reading voice. The Home screen, lessons, stories, and activities share the same speech engine in `src/lib/audio.ts`.

No Google Cloud TTS project, external TTS server, API key, or network voice service is required.

## Choose a child-friendly voice on the device

Voice quality depends on the speech engine and language voices installed on the phone or tablet.

On Android:
1. Open **Settings**.
2. Search for **Text-to-speech output** (the menu may be under Accessibility or General management).
3. Select the preferred speech engine.
4. Open its settings and install/select Telugu and English voices when available.
5. Use the device's voice preview to choose a clear, natural-sounding voice.

For this app:
- Telugu reading uses the `te-IN` locale.
- Indian English reading uses the `en-IN` locale.
- The app selects the best matching voice exposed by the device for the requested language.
- If a Telugu voice is not installed, the app shows a prompt to install the Telugu voice data.

## In-app playback

- Tap the speaker button to play.
- Tap again to pause; tap again to resume.
- The speed button cycles through **0.5× → 1× → 1.5×**.
- The selected speed is saved on the device and shared across reading screens.
- Recorded songs and pledges continue to use their original audio files.

## Important

The same app speech engine is used across reading features, but the actual voice options are supplied by the device. Different phones, Android versions, and installed speech engines may sound different. For the most consistent result, use the same device and selected speech engine when testing the Home screen and lesson/story reading.
