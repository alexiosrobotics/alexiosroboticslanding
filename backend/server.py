from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Literal
from datetime import datetime, timezone
from bson import ObjectId
from pydantic import BeforeValidator
from typing_extensions import Annotated


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Alexios Robotics API")
api_router = APIRouter(prefix="/api")


# ---------- Helpers ----------
def _oid(v):
    if isinstance(v, ObjectId):
        return str(v)
    return v


PyObjectId = Annotated[str, BeforeValidator(_oid)]


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


# ---------- Models ----------
class InquiryCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    email: EmailStr
    organization: Optional[str] = Field(default=None, max_length=200)
    inquiry_type: Literal["general", "engineering_contract", "funded_research"] = "general"
    message: str = Field(..., min_length=1, max_length=5000)


class Inquiry(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    name: str
    email: str
    organization: Optional[str] = None
    inquiry_type: str = "general"
    message: str
    created_at: str = Field(default_factory=_now_iso)


class NewsletterCreate(BaseModel):
    email: EmailStr


class NewsletterSub(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    email: str
    synced_to_crm: bool = False
    created_at: str = Field(default_factory=_now_iso)


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Alexios Robotics API online"}


@api_router.post("/inquiries", response_model=Inquiry, status_code=201)
async def create_inquiry(payload: InquiryCreate):
    doc = payload.model_dump()
    doc["created_at"] = _now_iso()
    result = await db.inquiries.insert_one(doc)
    saved = await db.inquiries.find_one({"_id": result.inserted_id})
    return Inquiry(**saved)


@api_router.get("/inquiries", response_model=List[Inquiry])
async def list_inquiries(inquiry_type: Optional[str] = None):
    query = {}
    if inquiry_type:
        query["inquiry_type"] = inquiry_type
    docs = await db.inquiries.find(query).sort("created_at", -1).to_list(500)
    return [Inquiry(**d) for d in docs]


@api_router.post("/newsletter", response_model=NewsletterSub, status_code=201)
async def newsletter_signup(payload: NewsletterCreate):
    email = payload.email.lower()
    existing = await db.newsletter.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=409, detail="This email is already subscribed.")

    doc = {"email": email, "synced_to_crm": False, "created_at": _now_iso()}

    # Optional CRM sync placeholder. The owner will attach their CRM API key
    # via the NEWSLETTER_CRM_API_KEY env var to enable syncing later.
    crm_key = os.environ.get("NEWSLETTER_CRM_API_KEY", "").strip()
    if crm_key:
        # Intentionally left as a hook for future CRM integration.
        doc["synced_to_crm"] = False

    result = await db.newsletter.insert_one(doc)
    saved = await db.newsletter.find_one({"_id": result.inserted_id})
    return NewsletterSub(**saved)


@api_router.get("/newsletter", response_model=List[NewsletterSub])
async def list_newsletter():
    docs = await db.newsletter.find({}).sort("created_at", -1).to_list(1000)
    return [NewsletterSub(**d) for d in docs]


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
