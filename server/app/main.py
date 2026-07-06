from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import notes, tags
from app.core.config import settings

app = FastAPI(title="Notes API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(notes.router, prefix="/api")
app.include_router(tags.router, prefix="/api")


@app.get("/health")
async def health():
    return {"status": "ok"}
