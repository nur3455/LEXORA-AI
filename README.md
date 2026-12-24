# LinguaAI — Real-Time AI Language Translator

A Flask web app for AI text translation, browser speech recognition, speech synthesis, and saved translation history.

## Features

- 70+ target/source language choices
- Context-aware translation through the OpenAI Responses API
- Automatic source-language detection when "Auto-detect" is selected
- Browser speech recognition (where supported)
- Browser text-to-speech for translated output
- Near-real-time speech segment translation
- Natural, Formal, and Casual tone settings
- SQLite translation history
- Responsive glassmorphism UI

## Requirements

- Python 3.10+
- An OpenAI API key with API billing/access enabled
- Chrome or Edge recommended for microphone demonstration
- Microphone permission; use `localhost` or HTTPS

## Setup

### 1. Open the project folder

```bash
cd LinguaAI
```

### 2. Create and activate a virtual environment

Windows PowerShell:

```powershell
py -m venv .venv
.venv\\Scripts\\Activate.ps1
```

macOS / Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure your API key

Copy `.env.example` to `.env`, then replace `your_api_key_here` with your own API key.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS / Linux:

```bash
cp .env.example .env
```

Keep `.env` private. Never commit or share your API key.

If the configured model is unavailable to your API account, set `OPENAI_MODEL` in `.env` to a text-generation model enabled for your account.

### 5. Run the app

```bash
python app.py
```

Open:

http://127.0.0.1:5000

The SQLite database is created automatically at `database/translations.db`.

## Testing checklist

1. Open the website and confirm the status says "AI engine connected".
2. Translate `Good morning. How are you?` from English to Japanese.
3. Try Auto-detect with a short sentence in another language.
4. Change tone from Natural to Formal and compare results.
5. Click Listen and confirm the browser speaks the translated text.
6. Click the microphone, allow access, speak a short sentence, and confirm recognized text is translated.
7. Confirm a translation appears under Recent translations.
8. Refresh the page and confirm history remains.
9. Swap languages and test a reverse translation.
10. Clear history and confirm the list is empty.

## Important limitations

- The 70+ language menu describes languages available for AI text translation. Browser speech recognition support varies by browser, operating system, locale, and network.
- The microphone uses the browser Web Speech API. It is not guaranteed to work in every browser or for every language.
- Speech synthesis voices are provided by the user's browser/operating system; voice quality and availability vary.
- Speech is processed in finalized recognition segments rather than a dedicated low-latency streaming speech pipeline.
- This is a university demo MVP, not a certified interpreter or production privacy/security system.
- API requests incur usage charges according to your OpenAI account and selected model.

## Architecture

Browser UI → Flask REST API → OpenAI Responses API → translated text → browser SpeechSynthesis.

Browser microphone → Web Speech API → recognized text → Flask translation endpoint.

## Presentation talking points

- Explain the difference between literal word substitution and context-aware translation.
- Show the speech-to-text → AI translation → text-to-speech pipeline.
- Explain that the browser handles microphone capture and playback while the backend protects the API key.
- Discuss limitations: dialects, accents, speech recognition availability, idioms, and latency.

## API reference

This project uses the OpenAI Responses API. See:
https://developers.openai.com/api/docs/guides/text
