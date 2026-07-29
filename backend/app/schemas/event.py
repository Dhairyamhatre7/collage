from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime

class EventBase(BaseModel):
    title: str
    description: str
    venue: str
    date_time: datetime
    capacity: int
    registration_deadline: datetime
    category: Optional[str] = None
    poster_url: Optional[str] = None
    is_published: bool = False
    is_featured: bool = False

class EventCreate(EventBase):
    pass

class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    venue: Optional[str] = None
    date_time: Optional[datetime] = None
    capacity: Optional[int] = None
    registration_deadline: Optional[datetime] = None
    category: Optional[str] = None
    poster_url: Optional[str] = None
    is_published: Optional[bool] = None
    is_featured: Optional[bool] = None

class EventInDBBase(EventBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class Event(EventInDBBase):
    pass
