
const $ = (id) => document.getElementById(id);

const sourceSelect = $("source-language");
const targetSelect = $("target-language");
const sourceText = $("source-text");
const output = $("translation-output");

let languages = {};
let lastTranslation = "";
let recognition = null;
let isListening = false;

async function initialize() {
  try {
    const response = await fetch("/api/languages");
    if (!response.ok) throw new Error("Language list unavailable.");

    languages = await response.json();

    Object.keys(languages)
      .sort((a, b) => a.localeCompare(b))
      .forEach(name => {
        sourceSelect.add(new Option(name, name));
        targetSelect.add(new Option(name, name));
      });

    targetSelect.value = "Japanese";
    $("output-language").textContent = targetSelect.value;
  } catch (error) {
    showError("Could not load the language list. Refresh the page.");
  }

  checkHealth();
  loadHistory();
  setupSpeechRecognition();
}

function showError(message) {
  $("error-message").textContent = message;
  $("error-message").classList.remove("hidden");
}

function clearError() {
  $("error-message").classList.add("hidden");
}

function setBusy(busy) {
  const button = $("translate-btn");
  button.disabled = busy;
  button.querySelector("span:first-child").textContent =
    busy ? "Translating…" : "Translate now";
}

async function checkHealth() {
  try {
    const response = await fetch("/api/health");
    const data = await response.json();

    $("service-status").textContent =
      data.translation_configured
        ? "AI engine connected"
        : "API key required";

    document.querySelector(".status-dot").style.background =
      data.translation_configured ? "#68e6bb" : "#f6c76b";
  } catch {
    $("service-status").textContent = "Service unavailable";
  }
}

async function translateText() {
  const text = sourceText.value.trim();

  if (!text) {
    showError("Type a message or use the microphone first.");
    return;
  }

  if (!targetSelect.value) {
    showError("Please select a target language.");
    return;
  }

  clearError();
  setBusy(true);
  output.textContent = "Translating with LEXORA AI…";

  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        source: sourceSelect.value,
        target: targetSelect.value,
        tone: $("tone-select").value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Translation failed.");
    }

    lastTranslation = data.translation;
    output.textContent = data.translation;

    $("detected-label").textContent =
      data.source === "Auto-detect"
        ? "LANGUAGE AUTO-DETECTED BY AI"
        : "AI TRANSLATION";

    $("output-language").textContent = data.target;

    await loadHistory();
  } catch (error) {
    output.innerHTML =
      '<span class="placeholder">Your translation will appear here...</span>';

    showError(error.message || "Could not translate. Please try again.");
  } finally {
    setBusy(false);
  }
}

function setupSpeechRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    $("mic-hint").textContent =
      "Speech recognition unavailable in this browser";
    $("mic-btn").disabled = true;
    $("mic-btn").title = "Try Chrome or Edge over localhost/HTTPS";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isListening = true;
    $("mic-btn").classList.add("mic-active");
    $("mic-btn").innerHTML = "■ <span>Stop</span>";
    $("listening-banner").classList.remove("hidden");
    $("mic-hint").textContent = "Listening to your voice…";
  };

  recognition.onresult = (event) => {
    let finalText = "";
    let interimText = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;

      if (event.results[i].isFinal) {
        finalText += transcript + " ";
      } else {
        interimText += transcript;
      }
    }

    if (finalText.trim()) {
      const existing = sourceText.value.trim();

      sourceText.value =
        (existing ? existing + " " : "") + finalText.trim();

      updateCharCount();
    }

    if (interimText) {
      $("mic-hint").textContent =
        "Hearing: " + interimText.slice(0, 48);
    }
  };

  recognition.onerror = (event) => {
    $("mic-hint").textContent =
      event.error === "not-allowed"
        ? "Microphone permission denied"
        : "Speech: " + event.error;
  };

  recognition.onend = () => {
    isListening = false;
    $("mic-btn").classList.remove("mic-active");
    $("mic-btn").innerHTML = "♩ <span>Speak</span>";
    $("listening-banner").classList.add("hidden");

    if (
      $("mic-hint").textContent.includes("Listening") ||
      $("mic-hint").textContent.includes("Hearing")
    ) {
      $("mic-hint").textContent = "Microphone ready";
    }
  };
}

function toggleMic() {
  if (!recognition) return;

  if (isListening) {
    recognition.stop();
    return;
  }

  const locale =
    sourceSelect.value === "Auto-detect"
      ? "en-US"
      : languages[sourceSelect.value];

  recognition.lang = locale || "en-US";

  try {
    recognition.start();
  } catch {
    showError("Microphone is starting. Please wait and try again.");
  }
}

function speakTranslation() {
  if (!lastTranslation) {
    showError("Translate something before playing audio.");
    return;
  }

  if (!("speechSynthesis" in window)) {
    showError("Speech output is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(lastTranslation);
  utterance.lang = languages[targetSelect.value] || "en-US";
  utterance.rate = 0.94;

  window.speechSynthesis.speak(utterance);
}

function updateCharCount() {
  $("char-count").textContent = `${sourceText.value.length} / 5000`;
}

async function loadHistory() {
  try {
    const response = await fetch("/api/history");
    const items = await response.json();

    const container = $("history-list");

    if (!items.length) {
      container.innerHTML =
        '<div class="empty-history">Your recent translations will show up here.</div>';
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="history-item">
        <div>
          <span class="history-meta">${escapeHtml(item.source)} → ${escapeHtml(item.target)}</span>
          <p>${escapeHtml(item.original)}</p>
        </div>
        <div>
          <span class="history-meta">${escapeHtml(item.created_at)}</span>
          <p>${escapeHtml(item.translated)}</p>
        </div>
        <button data-copy="${encodeURIComponent(item.translated)}">Copy</button>
      </div>
    `).join("");

    container.querySelectorAll("[data-copy]").forEach(button => {
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(
            decodeURIComponent(button.dataset.copy)
          );
          button.textContent = "Copied";
        } catch {
          showError("Clipboard access was blocked by your browser.");
        }
      });
    });
  } catch {
    // History is optional.
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

$("translate-btn").addEventListener("click", translateText);
$("mic-btn").addEventListener("click", toggleMic);
$("speak-btn").addEventListener("click", speakTranslation);

$("copy-btn").addEventListener("click", async () => {
  if (!lastTranslation) {
    return showError("There is no translation to copy yet.");
  }

  try {
    await navigator.clipboard.writeText(lastTranslation);
    $("copy-btn").innerHTML = "✓ <span>Copied</span>";
  } catch {
    showError("Clipboard access was blocked by your browser.");
  }
});

$("clear-btn").addEventListener("click", () => {
  sourceText.value = "";
  output.innerHTML =
    '<span class="placeholder">Your translation will appear here...</span>';

  lastTranslation = "";
  updateCharCount();
  clearError();
});

$("swap-btn").addEventListener("click", () => {
  if (sourceSelect.value === "Auto-detect") {
    return showError("Choose a source language before swapping.");
  }

  const oldSource = sourceSelect.value;
  sourceSelect.value = targetSelect.value;
  targetSelect.value = oldSource;

  $("output-language").textContent = targetSelect.value;

  const oldText = sourceText.value;
  sourceText.value = lastTranslation || oldText;

  output.innerHTML =
    '<span class="placeholder">Your translation will appear here...</span>';

  lastTranslation = "";
  updateCharCount();
  clearError();
});

targetSelect.addEventListener("change", () => {
  $("output-language").textContent = targetSelect.value;
});

sourceText.addEventListener("input", updateCharCount);

$("clear-history-btn").addEventListener("click", async () => {
  if (!confirm("Clear all saved translation history?")) return;

  await fetch("/api/history", { method: "DELETE" });
  loadHistory();
});

sourceText.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    translateText();
  }
});

initialize();
