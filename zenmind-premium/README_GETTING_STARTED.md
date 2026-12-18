# 🌟 ZenMind AI: Premium Mental Health & Clinical Biomarker Platform
**Complete Setup & Demonstration Guide for New Environments**

Welcome to **ZenMind AI**, a state-of-the-art, full-stack mental health operating system featuring real-time acoustic vocal biomarker analysis, AI cognitive reframing, dynamic wellness streak tracking, and military-grade clinical audit reporting.

This guide provides exact, step-by-step instructions to set up, initialize, and launch the entire application on any new laptop or computer in under 5 minutes.

---

## 📋 Prerequisites
Before starting, ensure the new laptop has the following installed:
1. **Python 3.9 or higher**: Download from [python.org](https://www.python.org/downloads/). Ensure you check the box **"Add Python to PATH"** during installation.
2. **Modern Web Browser**: Google Chrome, Microsoft Edge, Firefox, or Safari.
3. **Code Editor (Optional but recommended)**: Visual Studio Code ([download here](https://code.visualstudio.com/)).

---

## 🚀 Step-by-Step Installation & Launch Guide

### Step 1: Open the Project Folder
1. Unzip or clone the project folder onto your laptop (e.g., onto your Desktop or Documents folder).
2. Open the main project folder `zenmind-premium` in your code editor or terminal.

---

### Step 2: Set up the Python Virtual Environment (Backend)
To ensure all dependencies remain cleanly isolated, create a virtual environment in the `backend` folder.

1. Open your terminal (PowerShell, Command Prompt, or VS Code Terminal).
2. Navigate into the `backend` directory:
   ```bash
   cd "zenmind-premium/backend"
   ```
3. Create a new virtual environment named `venv`:
   ```bash
   python -m venv venv
   ```
4. Activate the virtual environment:
   * **Windows (PowerShell/CMD)**:
     ```bash
     .\venv\Scripts\activate
     ```
   * **Mac / Linux**:
     ```bash
     source venv/bin/activate
     ```
   *(You should now see `(venv)` appear at the beginning of your terminal prompt).*

5. Install the required core Python dependencies:
   ```bash
   pip install fastapi uvicorn sqlalchemy librosa soundfile pydantic pydantic-settings jinja2 python-multipart
   ```

---

### Step 3: Initialize the SQLite Database
The project utilizes a self-contained SQLite database (`zenmind.db`). You need to run the initialization script to build the tables, apply streak tracking columns, and generate default user accounts.

1. While still inside the `backend` folder with `(venv)` active, run:
   ```bash
   python init_db.py
   ```
2. You should see a success confirmation in your terminal:
   ```text
   Initializing Database...
   Database tables created successfully.
   Schema migration: Added streak tracking columns to users table.
   Dummy accounts and sample data verified successfully.
   ```

---

### Step 4: Start the FastAPI Backend Server
Now, launch the high-performance Uvicorn server to host the REST APIs.

1. In the same terminal, run the following command:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```
2. You will see Uvicorn start up successfully:
   ```text
   INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
   INFO:     Application startup complete.
   ```
*(Leave this terminal window open and running in the background).*

---

### Step 5: Launch the Frontend Client
The frontend is built using pure, high-fidelity HTML, CSS (Glassmorphism), and Vanilla JavaScript, making it completely serverless and instant to launch!

#### Option A: Direct File Open (Easiest)
1. Open your file explorer and navigate into the `zenmind-premium/frontend` folder.
2. Double-click on `index.html`. It will instantly open in your default web browser!

#### Option B: VS Code Live Server (Recommended for Developers)
1. Open the `zenmind-premium` folder in VS Code.
2. Install the **Live Server** extension (by *Ritwick Dey*).
3. Right-click on `frontend/index.html` and select **"Open with Live Server"**.

---

## 🔑 Default Test Accounts & Credentials
You can immediately log in and explore the platform using any of the following pre-configured accounts:

| Persona | Email | Password | Special Clearance / Notes |
| :--- | :--- | :--- | :--- |
| **Standard User** | `john@example.com` | `password123` | Real dynamic streak tracker active |
| **Premium User** | `premium@zenmind.ai` | `password123` | Unlocks advanced acoustic features |
| **System Admin** | `admin@zenmind.ai` | `password123` | Admin Clearance Code: `ZENMIND_ADMIN_777` |

---

## 🌟 Key Features to Showcase & Demonstrate

### 1. 🔥 Real Dynamic Streak Tracker
* Log in as `john@example.com`. Look at the top navigation bar to see the active flame badge (`🔥 X Day Streak`).
* Complete **2 activities** (e.g., send an AI Chat message, then analyze a Smart Journal entry).
* Watch the flame badge instantly increment the streak count in real-time!

### 2. 🎙️ Acoustic Voice Companion (Simulation Mode)
* Navigate to the **Voice Companion** tab.
* To demonstrate vocal biomarker analysis without requiring live microphone speech, use the **Examiner Simulation Mode** buttons at the top of the card.
* Click **🔥 High Stress / Rapid Speech** or **🧘 Calm & Balanced** to instantly trigger clinical vocal profiles, Librosa F0 pitch metrics, and real-time AI therapeutic feedback!

### 3. 🛡️ Military-Grade Security & Hashing
* Try registering a new user account. Notice the strict password strength enforcer (requires 8+ chars, uppercase, lowercase, number).
* All new passwords are cryptographically hashed using `hashlib.sha256` with a dedicated project salt.
* Attempting to log in with an incorrect password 5 times consecutively triggers an automated 5-minute brute-force account lockout (`HTTP 429 Too Many Requests`).

### 4. 📊 Clinical Audit Generator & System Settings
* Navigate to **SYSTEM -> Reports** in the left sidebar.
* Select a timeframe (7 days, 30 days) and click **Generate Clinical Audit Report** to instantly create and download a real, HIPAA-compliant clinical text summary file (`ZenMind_Clinical_Audit_YYYY-MM-DD.txt`) directly to your laptop!
* Navigate to **SYSTEM -> Settings** to calibrate your AI Twin preferences, adjust acoustic sensitivity sliders, and toggle military-grade memory isolation.

---

## 🛑 Troubleshooting & Resetting
* **Database Reset**: If you ever want to wipe all data and start completely fresh, simply delete the `zenmind.db` file in the `backend` folder and re-run `python init_db.py`.
* **Port Conflicts**: If port `8000` is already in use on your laptop, start Uvicorn on a different port: `uvicorn main:app --port 8080 --reload`, and update `API_BASE` in `frontend/app.js` to match `http://localhost:8080`.

**Enjoy exploring ZenMind AI! 🌿✨**
