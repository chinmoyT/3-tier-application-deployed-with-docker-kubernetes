from fastapi import APIRouter

from app.db.mongodb import notes_collection

router = APIRouter(tags=["tags"])


@router.get("/tags", response_model=list[str])
async def list_tags():
    tags = await notes_collection.distinct("tags")
    return sorted(tags)


@router.get("/categories", response_model=list[str])
async def list_categories():
    categories = await notes_collection.distinct("category")
    return sorted(c for c in categories if c)
