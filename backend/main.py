import os
import smtplib
import traceback
import json
import urllib.request
import urllib.error
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
# pyrefly: ignore [missing-import]
from fastapi import FastAPI, HTTPException, status
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware
# pyrefly: ignore [missing-import]
from pydantic import BaseModel, EmailStr
# pyrefly: ignore [missing-import]
from dotenv import load_dotenv

# Load environment variables from .env file if present
load_dotenv()

app = FastAPI(
    title="Portfolio Contact API",
    description="FastAPI backend to receive contact form submissions and send emails directly via SMTP or FormSubmit Cloud Gateway.",
    version="1.0.0",
)

# Enable CORS for frontend requests (Vite dev server, production URLs, etc.)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact frontend domains like ["https://groceryfresh.netlify.app"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    message: str

def send_via_formsubmit(request: ContactRequest):
    """Fallback method to deliver email via FormSubmit Cloud Gateway if SMTP isn't configured or fails."""
    url = "https://formsubmit.co/ajax/poolasimhadri07@gmail.com"
    payload = {
        "Sender Name": request.name,
        "Sender Email": str(request.email),
        "Message Content": request.message,
        "_replyto": str(request.email),
        "_subject": f"🚀 New Portfolio Message from {request.name} ({request.email})",
        "_template": "table",
        "_captcha": "false"
    }
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers={
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "PortfolioFastAPI/1.0"
    }, method="POST")
    
    with urllib.request.urlopen(req, timeout=12) as resp:
        return json.loads(resp.read().decode("utf-8"))

@app.get("/")
def read_root():
    return {"status": "online", "message": "Portfolio Contact FastAPI Backend is running!"}

@app.post("/api/contact", status_code=status.HTTP_200_OK)
def send_contact_email(request: ContactRequest):
    smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER", "poolasimhadri07@gmail.com").strip()
    # Remove any spaces that might have been accidentally copied with the 16-character app password
    smtp_password = os.getenv("SMTP_PASSWORD", "").replace(" ", "").strip()
    receiver_email = os.getenv("RECEIVER_EMAIL", "poolasimhadri07@gmail.com").strip()

    # Check if SMTP App Password has been configured; if not, use FormSubmit Cloud Gateway fallback
    if not smtp_password or "your_" in smtp_password.lower() or "here" in smtp_password.lower():
        print("[Backend] No Google App Password configured in .env. Automatically delivering email via FormSubmit Cloud Gateway...")
        try:
            send_via_formsubmit(request)
            print("[Backend] ✅ Email delivered successfully via FormSubmit Cloud Gateway!")
            return {"status": "success", "method": "cloud_gateway", "message": "Email delivered successfully to poolasimhadri07@gmail.com!"}
        except Exception as cloud_err:
            print(f"[Backend] ❌ Cloud Gateway Error: {cloud_err}")
            raise HTTPException(status_code=500, detail=f"Failed to deliver email via cloud gateway: {str(cloud_err)}")

    try:
        # Create MIME message
        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"🚀 New Portfolio Inquiry from {request.name} ({request.email})"
        msg["From"] = smtp_user
        msg["To"] = receiver_email
        msg["Reply-To"] = str(request.email)  # Clicking Reply in Gmail will reply directly to the sender!

        # Plain text version
        text_body = f"""
New Contact Message Received!

Sender Name: {request.name}
Sender Email: {request.email}

Message Content:
{request.message}
        """

        # Formatted HTML table version
        html_body = f"""
        <html>
          <body style="font-family: Arial, sans-serif; background-color: #070b14; color: #e2e8f0; padding: 20px;">
            <div style="max-w: 600px; margin: 0 auto; background-color: #0b1120; border: 1px solid #00f2fe; border-radius: 12px; padding: 24px; box-shadow: 0 0 20px rgba(0, 242, 254, 0.2);">
              <h2 style="color: #00f2fe; margin-top: 0; border-bottom: 1px solid rgba(0, 242, 254, 0.3); padding-bottom: 12px;">
                🚀 New Portfolio Message Received!
              </h2>
              <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #4facfe; width: 140px; border-bottom: 1px solid rgba(255,255,255,0.05);">Sender Name:</td>
                  <td style="padding: 10px; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.05);">{request.name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #4facfe; border-bottom: 1px solid rgba(255,255,255,0.05);">Sender Email:</td>
                  <td style="padding: 10px; color: #00f2fe; border-bottom: 1px solid rgba(255,255,255,0.05);">
                    <a href="mailto:{request.email}" style="color: #00f2fe; text-decoration: none;">{request.email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px; font-weight: bold; color: #4facfe; vertical-align: top;">Message:</td>
                  <td style="padding: 10px; color: #cbd5e1; line-height: 1.6; white-space: pre-wrap;">{request.message}</td>
                </tr>
              </table>
            </div>
          </body>
        </html>
        """

        msg.attach(MIMEText(text_body, "plain"))
        msg.attach(MIMEText(html_body, "html"))

        # Connect to Gmail SMTP server - Try Port 587 (TLS) first, fallback to Port 465 (SSL)
        try:
            print(f"[SMTP] Attempting to connect to {smtp_host}:587 (TLS)...")
            with smtplib.SMTP(smtp_host, 587, timeout=10) as server:
                server.ehlo()
                server.starttls()
                server.ehlo()
                server.login(smtp_user, smtp_password)
                server.sendmail(smtp_user, receiver_email, msg.as_string())
            print("[SMTP] ✅ Email sent successfully via Port 587!")
        except Exception as tls_error:
            print(f"[SMTP] Port 587 failed ({tls_error}), retrying with Port 465 (SSL)...")
            with smtplib.SMTP_SSL(smtp_host, 465, timeout=10) as server:
                server.ehlo()
                server.login(smtp_user, smtp_password)
                server.sendmail(smtp_user, receiver_email, msg.as_string())
            print("[SMTP] ✅ Email sent successfully via Port 465!")

        return {"status": "success", "message": "Email delivered successfully to poolasimhadri07@gmail.com!"}

    except Exception as e:
        print("\n" + "="*50)
        print("❌ SMTP EMAIL DELIVERY ERROR:")
        print(f"Error Type: {type(e).__name__}")
        print(f"Error Message: {str(e)}")
        print("[Backend] Automatically switching to FormSubmit Cloud Gateway fallback...")
        try:
            send_via_formsubmit(request)
            print("[Backend] ✅ Email sent successfully via FormSubmit Cloud Gateway fallback!")
            print("="*50 + "\n")
            return {"status": "success", "method": "cloud_gateway_fallback", "message": "Email delivered successfully via FormSubmit fallback!"}
        except Exception as cloud_err:
            print(f"❌ Cloud Gateway Fallback Failed: {cloud_err}")
            traceback.print_exc()
            print("="*50 + "\n")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to send email via SMTP ({str(e)}) and cloud fallback ({str(cloud_err)})"
            )

