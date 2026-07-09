import os
from pathlib import Path


class Settings:
    """Runtime configuration sourced from environment variables."""

    APP_NAME: str = os.getenv("APP_NAME", "NeuroDrive Vision Mobile")
    APP_ENV: str = os.getenv("APP_ENV", "development")
    APP_VERSION: str = os.getenv("APP_VERSION", "0.1.0")
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "info")

    SERVICE: str = "neurodrive-vision-mobile-mvp"
    PRODUCT: str = "NeuroDrive Vision Mobile"
    PLATFORM: str = "OpenDrive Platform"

    @property
    def static_dir(self) -> Path:
        """
        Directory holding the compiled React build.

        Order of resolution:
        1. STATIC_DIR env var (used in production / Docker).
        2. `app/static` bundled next to the backend (Docker image copies it here).
        3. `../frontend/dist` for local development after `npm run build`.
        """
        env_dir = os.getenv("STATIC_DIR")
        if env_dir:
            return Path(env_dir)

        app_dir = Path(__file__).resolve().parent.parent  # backend/app
        bundled = app_dir / "static"
        if bundled.exists():
            return bundled

        return app_dir.parent.parent / "frontend" / "dist"


settings = Settings()
