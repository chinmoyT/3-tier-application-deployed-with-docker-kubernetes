from typing import Optional

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, HTTPException, Query

from app.db.mongodb import notes_collection
from app.models.note import Note, NoteCreate, NoteUpdate, now

router = APIRouter(prefix="/notes", tags=["notes"])


def _object_id(note_id: str) -> ObjectId:
    try:
        return ObjectId(note_id)
    except InvalidId:
        raise HTTPException(status_code=404, detail="Note not found")


@router.get("", response_model=list[Note])
async def list_notes(
    tag: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    search: Optional[str] = Query(default=None),
):
    query: dict = {}
    if tag:
        query["tags"] = tag
    if category:
        query["category"] = category
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"content": {"$regex": search, "$options": "i"}},
        ]

    cursor = notes_collection.find(query).sort("updated_at", -1)
    return [Note.from_mongo(doc) async for doc in cursor]


@router.post("", response_model=Note, status_code=201)
async def create_note(payload: NoteCreate):
    timestamp = now()
    doc = {
        **payload.model_dump(),
        "created_at": timestamp,
        "updated_at": timestamp,
    }
    result = await notes_collection.insert_one(doc)
    created = await notes_collection.find_one({"_id": result.inserted_id})
    return Note.from_mongo(created)


@router.get("/{note_id}", response_model=Note)
async def get_note(note_id: str):
    doc = await notes_collection.find_one({"_id": _object_id(note_id)})
    if not doc:
        raise HTTPException(status_code=404, detail="Note not found")
    return Note.from_mongo(doc)


@router.put("/{note_id}", response_model=Note)
async def update_note(note_id: str, payload: NoteUpdate):
    oid = _object_id(note_id)
    updates = {k: v for k, v in payload.model_dump().items() if v is not None}
    if updates:
        updates["updated_at"] = now()
        result = await notes_collection.update_one({"_id": oid}, {"$set": updates})
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Note not found")

    doc = await notes_collection.find_one({"_id": oid})
    if not doc:
        raise HTTPException(status_code=404, detail="Note not found")
    return Note.from_mongo(doc)


@router.delete("/{note_id}", status_code=204)
async def delete_note(note_id: str):
    result = await notes_collection.delete_one({"_id": _object_id(note_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Note not found")
