# LEXORA AI — Words Without Borders 🌍

**Translate. Understand. Connect.**

LEXORA AI is an AI-powered multi-language translation web application designed to make communication easier across language barriers.

Powered by Google's Gemini AI, LEXORA AI provides context-aware translations through a clean, modern, and responsive interface.

---

## 🚀 Live Demo

\<p align="center">   \<a href="[https://lexora-ai-2sy9.onrender.com](https://lexora-ai-2sy9.onrender.com)">     \<strong>🌍 Try LEXORA AI Live\</strong>   \</a> \</p>

Experience LEXORA AI directly from your browser. No installation required.

**Website:** [https://lexora-ai-2sy9.onrender.com](https://lexora-ai-2sy9.onrender.com)

*Note: The free hosting service may take a short time to wake up after a period of inactivity.*

---

## 🖥️ Homepage Preview

\<p align="center">   \<img src="screenshots/homepage.png" alt="LEXORA AI Homepage" width="100%"> \</p>

*LEXORA AI — Words Without Borders.*

---

## ✨ Features

- **AI-Powered Translation:** Generate translations using Google Gemini AI.
- **Multiple Languages:** Translate between supported languages.
- **Tone Selection:** Choose a suitable translation tone.
- **Voice Input:** Enter text using microphone input where supported.
- **Text-to-Speech:** Listen to translated text.
- **One-Click Copy:** Quickly copy translated content.
- **Translation History:** Access previous translations.
- **Responsive Interface:** Designed for desktop and mobile screens.
- **Modern UI:** Dark-themed interface with gradient backgrounds and glassmorphism-inspired elements.

---

## 🛠️ Technology Stack

| Technology       | Purpose                       |
| ---------------- | ----------------------------- |
| Python           | Backend programming           |
| Flask            | Web application framework     |
| Google Gemini AI | AI translation                |
| HTML5            | Web page structure            |
| CSS3             | Styling and responsive design |
| JavaScript       | Frontend interactions         |
| Git & GitHub     | Version control               |
| Render           | Web hosting                   |

---

## 📁 Project Structure

```text
LEXORA-AI/
│
├── modules/
│   ├── __init__.py
│   ├── history.py
│   ├── languages.py
│   └── translator.py
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── screenshots/
│   └── homepage.png
│
├── .env.example
├── .gitignore
├── app.py
├── README.md
└── requirements.txt
```

---

## ⚙️ Run Locally

Follow these steps to run LEXORA AI on your computer.

### 1. Clone the Repository

```bash
git clone https://github.com/nur3455/LEXORA-AI.git
```

### 2. Open the Project Directory

```bash
cd LEXORA-AI
```

### 3. Create a Virtual Environment

**Windows:**

```powershell
python -m venv .venv
.venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure Environment Variables

Create a `.env` file in the project root directory.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from Google AI Studio:

[https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)

### 6. Start the Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

---

## 🔐 Security

- API keys are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Never publish private API keys or credentials.
- Use `.env.example` as a configuration reference.

---

## ☁️ Deployment

LEXORA AI is deployed using Render as a Python Flask web service.

**Deployment URL:** [https://lexora-ai-2sy9.onrender.com](https://lexora-ai-2sy9.onrender.com)

The current deployment uses the free hosting tier, which has resource and availability limitations.

---

## 🎯 Project Goal

The goal of LEXORA AI is to reduce language barriers through accessible AI-powered translation technology.

It aims to provide a simple and intuitive platform where people can translate, understand, and connect across different languages.

---

## 👨‍💻 Developer

**Project:** LEXORA AI
**Tagline:** Words Without Borders.
**Category:** Artificial Intelligence / Language Translation
**Repository:** [https://github.com/nur3455/LEXORA-AI](https://github.com/nur3455/LEXORA-AI)

---

\<p align="center">
&#x20; \<strong>LEXORA AI\</strong>\<br>
&#x20; Words Without Borders.\<br>\<br>
&#x20; \<em>Translate. Understand. Connect.\</em>
\</p>
