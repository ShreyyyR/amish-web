from pydantic import BaseModel
from typing import Optional

class CareerApplication(BaseModel):
    firstName: str
    lastName: str
    email: str
    phone: str
    position: str
    experience: str
    education: str
    coverLetter: Optional[str] = None