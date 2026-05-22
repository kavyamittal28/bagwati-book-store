from pydantic import BaseModel, Field
from typing import Optional


class InquiryCreate(BaseModel):
    name: str
    phone: str
    requirement: str = "Retail Inquiry"
    message: str


class InquiryUpdate(BaseModel):
    is_read: Optional[bool] = None
