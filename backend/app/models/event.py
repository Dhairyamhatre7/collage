from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.core.database import Base
import datetime

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    description = Column(Text, nullable=False)
    venue = Column(String, nullable=False)
    date_time = Column(DateTime, nullable=False)
    capacity = Column(Integer, nullable=False)
    registration_deadline = Column(DateTime, nullable=False)
    category = Column(String, index=True)
    poster_url = Column(String, nullable=True)
    is_published = Column(Boolean, default=False)
    is_featured = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationships
    registrations = relationship("Registration", back_populates="event")
    attendances = relationship("Attendance", back_populates="event")

class Registration(Base):
    __tablename__ = "registrations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    registered_at = Column(DateTime, default=datetime.datetime.utcnow)
    status = Column(String, default="CONFIRMED") # Could be WAITLISTED, CANCELLED

    user = relationship("User", back_populates="registrations")
    event = relationship("Event", back_populates="registrations")

class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    checked_in_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="attendances")
    event = relationship("Event", back_populates="attendances")
