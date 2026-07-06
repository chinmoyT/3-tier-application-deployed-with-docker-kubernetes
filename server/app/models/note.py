from datetime import datetime, timezone
from typing import Optional

from pydantic import BaseModel, Field


class NoteCreate(BaseModel):
    title: str
    content: str = ""
    tags: list[str] = Field(default_factory=list)
    category: Optional[str] = None


class NoteUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    tags: Optional[list[str]] = None
    category: Optional[str] = None


class Note(BaseModel):
    id: str
    title: str
    content: str
    tags: list[str] = Field(default_factory=list)
    category: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    @staticmethod
    def from_mongo(doc: dict) -> "Note":
        return Note(
            id=str(doc["_id"]),
            title=doc["title"],
            content=doc.get("content", ""),
            tags=doc.get("tags", []),
            category=doc.get("category"),
            created_at=doc["created_at"],
            updated_at=doc["updated_at"],
        )


def now() -> datetime:
    return datetime.now(timezone.utc)
