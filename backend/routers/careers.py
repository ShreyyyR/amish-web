import logging
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.application import MIMEApplication
from typing import Optional
from fastapi import APIRouter, HTTPException, UploadFile, File, Form

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/careers")
async def submit_career_application(
    firstName: str = Form(...),
    lastName: str = Form(...),
    email: str = Form(...),
    phone: str = Form(...),
    position: str = Form(...),
    experience: str = Form(...),
    education: str = Form(...),
    coverLetter: Optional[str] = Form(None),
    resume: UploadFile = File(...)
):
    """
    Handle career application by sending an email with the resume attached.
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
    msg['Subject'] = f"New Career Application: {position} - {firstName} {lastName}"

    body = f"""
    You have received a new career application:

    Name: {firstName} {lastName}
    Email: {email}
    Phone: {phone}
    Position Applied For: {position}
    Years of Experience: {experience}
    Highest Education: {education}

    Cover Letter:
    {coverLetter or 'Not provided'}
    """
    msg.attach(MIMEText(body, 'plain'))

    # Attach the resume
    try:
        resume_content = await resume.read()
        attachment = MIMEApplication(resume_content, _subtype=resume.content_type.split('/')[1])
        attachment.add_header('Content-Disposition', 'attachment', filename=resume.filename)
        msg.attach(attachment)
    except Exception as e:
        logger.error(f"Failed to read or attach resume: {e}")
        raise HTTPException(status_code=500, detail="Error processing resume file.")

    # Send the email
    try:
        with smtplib.SMTP(SMTP_SERVER, int(SMTP_PORT)) as server:
            server.starttls()
            server.login(SMTP_USERNAME, SMTP_PASSWORD)
            server.send_message(msg)
            logger.info(f"Career application email sent successfully to {TO_EMAIL}")
        return {"message": "Thank you for your application! We will review it and get back to you soon."}
    except smtplib.SMTPAuthenticationError as e:
        logger.error(f"SMTP authentication error: {e}")
        raise HTTPException(status_code=500, detail="SMTP authentication failed. Check server configuration.")
    except Exception as e:
        logger.error(f"Failed to send career application email: {e}")
        raise HTTPException(status_code=500, detail="An error occurred while sending the email.")