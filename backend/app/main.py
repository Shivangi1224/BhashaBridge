from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
import logging

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError

from app.api.v1.categories import router as categories_router
from app.api.v1.health import router as health_router
from app.api.v1.schemes import router as schemes_router
from app.api.v1.search import router as search_router
from app.api.v1.updates import router as updates_router
from app.core.config import get_settings
from app.db.session import check_database_connection, engine, is_pgvector_available

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    """Verify DB status safely without blocking FastAPI startup."""
    if check_database_connection():
        logger.info("PostgreSQL connection verified.")
        if is_pgvector_available():
            logger.info("pgvector extension is enabled.")
        else:
            logger.warning("pgvector extension is not enabled yet.")
    else:
        logger.warning(
            "PostgreSQL is currently unavailable; database-backed routes will return HTTP 503."
        )

    yield
    engine.dispose()


def create_app() -> FastAPI:
    settings = get_settings()

    application = FastAPI(
        title=f"{settings.APP_NAME} API",
        version="0.1.0",
        debug=settings.DEBUG,
        lifespan=lifespan,
    )

    allowed_origins = [
        origin.strip()
        for origin in settings.FRONTEND_ORIGIN.split(",")
        if origin.strip()
    ]

    application.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization"],
    )

    @application.exception_handler(SQLAlchemyError)
    async def sqlalchemy_exception_handler(
        _request: Request, _exc: SQLAlchemyError
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content={"detail": "Database service temporarily unavailable."},
        )

    application.include_router(health_router, prefix="/api/v1")
    application.include_router(schemes_router, prefix="/api/v1")
    application.include_router(categories_router, prefix="/api/v1")
    application.include_router(updates_router, prefix="/api/v1")
    application.include_router(search_router, prefix="/api/v1")

    return application


app = create_app()
