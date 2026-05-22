from contextlib import asynccontextmanager
from datetime import datetime, timezone
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.openapi.utils import get_openapi
from config import settings
from database import db_client
from routers import auth, products, brands, categories, contact, otp, orders
import os
import uvicorn

# Global startup time
start_time = datetime.now(timezone.utc)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize MongoDB connection
    await db_client.connect()
    yield
    # Shutdown: Close MongoDB connection
    await db_client.disconnect()


app = FastAPI(
    title="Bhagwati Book Centre API",
    version="1.0.0",
    description="REST API for the Bhagwati Book Centre e-commerce platform.\n\n"
                "Handles product catalog, user authentication, and customer inquiries.",
    lifespan=lifespan,
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, tags=["Authentication"])
app.include_router(products.router, tags=["Products"])
app.include_router(brands.router, tags=["Brands"])
app.include_router(categories.router, tags=["Categories"])
app.include_router(contact.router, tags=["Contact"])
app.include_router(otp.router, tags=["OTP"])
app.include_router(orders.router, tags=["Orders"])


@app.get("/api/health", tags=["System"])
async def health_check():
    """Service health and basic diagnostics."""
    uptime = datetime.now(timezone.utc) - start_time
    db_status = await db_client.check_health()

    return {
        "status": "healthy" if db_status else "degraded",
        "uptime": str(uptime),
        "database": "connected" if db_status else "disconnected",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "version": "1.0.0"
    }


def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema
    schema = get_openapi(
        title=app.title,
        version=app.version,
        description=app.description,
        routes=app.routes,
    )
    # Customize OpenAPI schema if needed
    app.openapi_schema = schema
    return app.openapi_schema


app.openapi = custom_openapi

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=False)
