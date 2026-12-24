#python app.py
import os
import threading
import webbrowser

from flask import Flask, jsonify, render_template, request
from dotenv import load_dotenv

from modules.languages import LANGUAGES
from modules.translator import translate_text, TranslationError
from modules.history import (
    init_db,
    save_translation,
    get_history,
    clear_history
)

load_dotenv()

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 32 * 1024
app.config["JSON_SORT_KEYS"] = False

init_db()


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/api/health")
def health():
    return jsonify({
        "status": "ok",
        "translation_configured": bool(os.getenv("GEMINI_API_KEY")),
        "provider": "Google Gemini",
        "model": "gemini-3.5-flash-lite"
    })


@app.get("/api/languages")
def languages():
    return jsonify(LANGUAGES)


@app.post("/api/translate")
def translate():
    data = request.get_json(silent=True) or {}

    text = (data.get("text") or "").strip()
    source = data.get("source", "Auto-detect")
    target = data.get("target", "Japanese")
    tone = data.get("tone", "Natural")

    if not text:
        return jsonify({
            "error": "Enter or speak something to translate."
        }), 400

    if len(text) > 5000:
        return jsonify({
            "error": "Please keep each translation under 5,000 characters."
        }), 400

    if target not in LANGUAGES:
        return jsonify({
            "error": "Please choose a supported target language."
        }), 400

    if source != "Auto-detect" and source not in LANGUAGES:
        return jsonify({
            "error": "Please choose a supported source language."
        }), 400

    if tone not in {"Natural", "Formal", "Casual"}:
        tone = "Natural"

    try:
        result = translate_text(text, source, target, tone)

        record_id = save_translation(
            text,
            result,
            source,
            target,
            tone
        )

        return jsonify({
            "id": record_id,
            "original": text,
            "translation": result,
            "source": source,
            "target": target,
            "tone": tone
        })

    except TranslationError as exc:
        return jsonify({"error": str(exc)}), 502

    except Exception:
        app.logger.exception("Unexpected translation failure")

        return jsonify({
            "error": "Something went wrong. Please try again."
        }), 500


@app.get("/api/history")
def history():
    return jsonify(get_history())


@app.delete("/api/history")
def delete_history():
    clear_history()
    return jsonify({"status": "cleared"})


if __name__ == "__main__":

    host = "127.0.0.1"
    port = int(os.getenv("PORT", "5000"))

    url = f"http://{host}:{port}"

    print("\n" + "=" * 50)
    print("       TRANSLATOR - GEMINI AI")
    print("=" * 50)
    print("\nStarting Translator Website...")
    print(f"Website URL: {url}")
    print("Browser will open automatically.")
    print("\nPress CTRL+C to stop the server.")
    print("=" * 50 + "\n")

    # Open the website automatically after the server starts.
    threading.Timer(
        1.5,
        lambda: webbrowser.open_new(url)
    ).start()

    app.run(
        host=host,
        port=port,
        debug=os.getenv("FLASK_DEBUG") == "1",
        use_reloader=False
    )
