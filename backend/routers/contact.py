import logging
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from fastapi import APIRouter, HTTPException
from schemas.contact import ContactForm

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/contact")
async def submit_contact_form(form_data: ContactForm):
    """
    Handle contact form submission by sending an email.
    """
    SMTP_SERVER = os.getenv("SMTP_SERVER")
    SMTP_PORT = os.getenv("SMTP_PORT")
    SMTP_USERNAME = os.getenv("SMTP_USERNAME")
    SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
    TO_EMAIL = "amishharsoor003@gmail.com"

    if not all([SMTP_SERVER, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD]):
        logger.error("SMTP environment variables are not configured.")
        raise HTTPException(status_code=500, detail="Server is not configured for sending emails.")

    msg = MIMEMultipart()
    msg['From'] = SMTP_USERNAME
    msg['To'] = TO_EMAIL
    msg['Subject'] = f"New Contact Form Submission from {form_data.name}"

    body = f"""
    You have received a new message from your website contact form:

    Name: {form_data.name}
    Email: {form_data.email}

    Message:
    {form_data.message}
    """
    msg.attach(MIMEText(body, 'plain'))

    try:
        with smtplib.SMTP(SMTP_SERVER, int(SMTP_PORT)) as server:
            server.starttls()
            server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.send_message(msg)
            logger.info(f"Contact form email sent successfully to {TO_EMAIL}")
        return {"message": "Thank you for your message! We will get back to you soon."}
    except smtplib.SMTPAuthenticationError as e:
        logger.error(f"SMTP authentication error: {e}")
        raise HTTPException(status_code=500, detail="SMTP authentication failed. Check server configuration.")
    except Exception as e:
        logger.error(f"Failed to send email: {e}")
        raise HTTPException(status_code=500, detail="An error occurred while sending the email.")