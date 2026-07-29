from pydantic_settings import BaseSettings
from pydantic import ConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "College Event Management API"
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./college_events.db"
    SECRET_KEY: str = "a-very-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30 * 24 * 60 # 30 days

    model_config = ConfigDict(env_file=".env")

settings = Settings()
