import os
from pydantic import BaseModel

class RubricWeights(BaseModel):
    skill_coverage: int = 30
    experience: int = 20
    projects: int = 15
    job_requirement_coverage: int = 15
    achievement_specificity: int = 10
    readability: int = 10

class Settings:
    PROJECT_NAME: str = "Kaushal Marg (कौशल मार्ग) API"
    VERSION: str = "1.0.0"
    TAGLINE: str = "कौशल से अवसर तक. From skill to opportunity."
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./kaushal_marg.db")
    MAX_FILE_SIZE_MB: int = 10
    MAX_FILE_SIZE_BYTES: int = 10 * 1024 * 1024
    ALLOWED_EXTENSIONS: set = {".pdf", ".docx", ".txt"}
    
    # AI configuration
    AI_PROVIDER: str = os.getenv("AI_PROVIDER", "none")  # none, gemini, openai, anthropic
    AI_MODEL: str = os.getenv("AI_MODEL", "gemini-2.5-flash")
    AI_API_KEY: str = os.getenv("AI_API_KEY", "")

    # Matching Rubric Weights
    RUBRIC: RubricWeights = RubricWeights()

settings = Settings()
