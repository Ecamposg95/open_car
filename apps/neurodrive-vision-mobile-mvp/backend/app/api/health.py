from fastapi import APIRouter

from ..core.config import settings

router = APIRouter()


@router.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": settings.SERVICE,
        "product": settings.PRODUCT,
        "platform": settings.PLATFORM,
        "version": settings.APP_VERSION,
    }
