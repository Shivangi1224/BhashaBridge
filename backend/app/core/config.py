from functools import lru_cache
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "BhashaBridge"
    APP_ENV: str = "development"
    DEBUG: bool = True

    DATABASE_URL: str = "postgresql+psycopg://user:password@localhost:5432/bhashabridge"

    PARAM_API_KEY: str = ""
    PARAM_API_URL: str = ""
    PARAM_MODEL: str = ""
    PARAM_EMBEDDING_DIMENSIONS: int = Field(default=2048, gt=0)
    PARAM_TIMEOUT_SECONDS: float = Field(default=30.0, gt=0)

    FRONTEND_ORIGIN: str = "http://localhost:5173,http://127.0.0.1:5173"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()
