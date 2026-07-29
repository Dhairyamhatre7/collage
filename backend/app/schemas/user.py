from pydantic import BaseModel, ConfigDict
from typing import Optional
from app.models.user import UserRole

# Shared properties
class UserBase(BaseModel):
    email: str
    full_name: str
    student_id: Optional[str] = None
    department: Optional[str] = None

# Properties to receive via API on creation
class UserCreate(UserBase):
    password: str

# Properties to receive via API on update
class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    student_id: Optional[str] = None
    department: Optional[str] = None
    password: Optional[str] = None

class UserInDBBase(UserBase):
    id: int
    role: UserRole
    is_active: bool

    model_config = ConfigDict(from_attributes=True)

# Additional properties to return via API
class User(UserInDBBase):
    pass

# Token
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenPayload(BaseModel):
    sub: Optional[str] = None
