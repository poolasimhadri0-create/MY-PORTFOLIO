# Portfolio Contact FastAPI Backend

This folder contains a lightweight Python **FastAPI** backend that receives contact form submissions from your React frontend and sends an email directly to **`poolasimhadri07@gmail.com`** using Google SMTP with custom HTML table formatting.

## Features
- **Direct Inbox Delivery**: Uses Python `smtplib` to deliver messages straight to your Gmail.
- **Reply-To Header**: When you hit **Reply** in Gmail, your message will automatically be sent to the visitor's email address.
- **Hero-Matched HTML Email**: Formats incoming emails as a sleek dark-mode HTML table styled in your portfolio's cyan/navy brand colors.
- **CORS Enabled**: Ready to accept requests from your Vite dev server (`http://localhost:5173`) or production domains.

---

## 1. Prerequisites (Python & Dependencies)

Open your terminal inside the `backend/` directory and install required dependencies:

```powershell
cd backend
pip install -r requirements.txt
```

---

## 2. Gmail SMTP Setup (App Password)

Google requires an **App Password** to allow external applications (like Python script or FastAPI) to send emails securely through your Gmail account without exposing your actual login password.

### Step-by-Step Instructions:
1. Go to your **Google Account Security Settings**: [https://myaccount.google.com/security](https://myaccount.google.com/security)
2. Ensure **2-Step Verification** is enabled.
3. In the search box at the top of Google Account settings, type **App Passwords** and click on it.
4. In the "App name" field, enter: `Portfolio Contact API` and click **Create**.
5. Google will generate a **16-character code** (e.g., `abcd efgh ijkl mnop`). Copy this code without spaces.
6. Copy the `.env.example` file to a new file named `.env` inside the `backend/` directory:
   ```powershell
   copy .env.example .env
   ```
7. Open `.env` and replace `your_16_character_app_password_here` with your 16-character code:
   ```env
   SMTP_PASSWORD=abcdefghijklmnop
   ```

---

## 3. Running the Backend Server Locally

To start the FastAPI server with live reloading:

```powershell
python -m uvicorn main:app --reload --port 8000
```

Once running, your backend API will be available at:
- **API Endpoint**: `http://localhost:8000/api/contact`
- **Interactive API Docs (Swagger UI)**: `http://localhost:8000/docs`

---

## 4. Connecting from Frontend React App

In your React frontend (`src/components/Contact.jsx`), you can configure the backend URL:

```javascript
const BACKEND_URL = "http://localhost:8000/api/contact";
```

When someone submits the contact form, it will POST their Name, Email, and Message to this endpoint, and you will receive an HTML email in your inbox!
