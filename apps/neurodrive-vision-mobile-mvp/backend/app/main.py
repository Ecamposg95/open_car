from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from .api.health import router as health_router
from .core.config import settings

app = FastAPI(title=settings.APP_NAME, version=settings.APP_VERSION)

# API routes are registered first so they take precedence over the SPA fallback.
app.include_router(health_router, prefix="/api")

static_dir = settings.static_dir

if static_dir.exists():
    assets_dir = static_dir / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/")
    def index() -> FileResponse:
        return FileResponse(static_dir / "index.html")

    @app.get("/{full_path:path}")
    def spa_fallback(full_path: str) -> FileResponse:
        # Unknown /api/* paths must 404, not return the SPA shell.
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="Not Found")

        candidate = static_dir / full_path
        if candidate.is_file():
            return FileResponse(candidate)

        # Client-side routing: serve the SPA entrypoint for everything else.
        return FileResponse(static_dir / "index.html")

else:

    @app.get("/")
    def index_missing() -> JSONResponse:
        return JSONResponse(
            {
                "message": (
                    "Frontend build not found. Run `npm run build` in frontend/ "
                    "or build via the Dockerfile."
                ),
                "service": settings.SERVICE,
            }
        )
