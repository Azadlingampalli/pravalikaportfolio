from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import bcrypt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
db_name = os.environ.get("DB_NAME", "portfolio_db")

client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

JWT_SECRET = os.environ.get(
    "JWT_SECRET",
    "pravalika_super_secret_jwt_key_2025"
)
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24

security = HTTPBearer(auto_error=False)

app = FastAPI(
    title="Pravalika Vemula Portfolio API",
    version="1.0.0"
)

api_router = APIRouter(prefix="/api")

UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

app.mount(
    "/api/uploads",
    StaticFiles(directory=str(UPLOAD_DIR)),
    name="uploads"
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


# ============================================================
# MODELS
# ============================================================

class AdminLogin(BaseModel):
    email: str
    password: str


class ProjectModel(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    techStack: List[str]
    imageUrl: str = ""
    githubUrl: str = ""
    liveUrl: Optional[str] = ""
    featured: bool = False
    category: str = "Hardware"


class SkillModel(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    proficiency: int = 90
    icon: Optional[str] = "Cpu"


class ResearchModel(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    subtitle: str
    description: str
    tags: List[str]
    date: str
    imageUrl: Optional[str] = ""


class EducationModel(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    degree: str
    institution: str
    period: str
    score: str
    description: str


class CertificationModel(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    issuer: str
    date: str
    credentialId: Optional[str] = ""
    badgeUrl: Optional[str] = ""


class ContactCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str


# ============================================================
# AUTHENTICATION
# ============================================================

async def verify_admin(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authentication token"
        )

    try:
        payload = jwt.decode(
            credentials.credentials,
            JWT_SECRET,
            algorithms=[JWT_ALGORITHM]
        )

        if payload.get("role") != "admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Admin privileges required"
            )

        return payload

    except jwt.PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token"
        )


# ============================================================
# DATABASE STARTUP
# ============================================================

@app.on_event("startup")
async def startup_db():
    try:
        # Check MongoDB connection
        await client.admin.command("ping")
        logger.info("MongoDB connection successful")

        # Create default admin if it does not exist
        admin_count = await db.users.count_documents(
            {"email": "admin@pravalika.dev"}
        )

        if admin_count == 0:
            hashed_pw = bcrypt.hashpw(
                "SecureAdminPassword123!".encode("utf-8"),
                bcrypt.gensalt()
            ).decode("utf-8")

            await db.users.insert_one({
                "email": "admin@pravalika.dev",
                "password": hashed_pw,
                "role": "admin",
                "createdAt": datetime.now(timezone.utc).isoformat()
            })

            logger.info("Default admin account created")

        else:
            logger.info("Default admin account already exists")

    except Exception as e:
        logger.error(f"Startup DB error: {e}")


# ============================================================
# ROOT
# ============================================================

@api_router.get("/")
async def root():
    return {
        "message": "Pravalika Vemula Portfolio API is running successfully"
    }


# ============================================================
# AUTH
# ============================================================

@api_router.post("/auth/login")
async def admin_login(creds: AdminLogin):
    user = await db.users.find_one(
        {"email": creds.email},
        {"_id": 0}
    )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not bcrypt.checkpw(
        creds.password.encode("utf-8"),
        user["password"].encode("utf-8")
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token_payload = {
        "sub": user["email"],
        "role": user["role"],
        "exp": datetime.now(timezone.utc)
        + timedelta(hours=JWT_EXPIRATION_HOURS)
    }

    token = jwt.encode(
        token_payload,
        JWT_SECRET,
        algorithm=JWT_ALGORITHM
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "email": user["email"]
    }


@api_router.get("/auth/verify")
async def verify_token(admin: dict = Depends(verify_admin)):
    return {
        "status": "success",
        "admin": admin
    }


# ============================================================
# PROJECTS
# ============================================================

@api_router.get(
    "/projects",
    response_model=List[ProjectModel]
)
async def get_projects():
    return await db.projects.find(
        {},
        {"_id": 0}
    ).to_list(100)


@api_router.post(
    "/projects",
    response_model=ProjectModel
)
async def create_project(
    project: ProjectModel,
    admin: dict = Depends(verify_admin)
):
    await db.projects.insert_one(project.model_dump())
    return project


@api_router.put(
    "/projects/{project_id}",
    response_model=ProjectModel
)
async def update_project(
    project_id: str,
    project: ProjectModel,
    admin: dict = Depends(verify_admin)
):
    data = project.model_dump()
    data["id"] = project_id

    result = await db.projects.replace_one(
        {"id": project_id},
        data
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    return data


@api_router.delete("/projects/{project_id}")
async def delete_project(
    project_id: str,
    admin: dict = Depends(verify_admin)
):
    result = await db.projects.delete_one(
        {"id": project_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    return {
        "message": "Project deleted successfully"
    }


# ============================================================
# SKILLS
# ============================================================

@api_router.get(
    "/skills",
    response_model=List[SkillModel]
)
async def get_skills():
    return await db.skills.find(
        {},
        {"_id": 0}
    ).to_list(100)


@api_router.post(
    "/skills",
    response_model=SkillModel
)
async def create_skill(
    skill: SkillModel,
    admin: dict = Depends(verify_admin)
):
    await db.skills.insert_one(skill.model_dump())
    return skill


@api_router.put(
    "/skills/{skill_id}",
    response_model=SkillModel
)
async def update_skill(
    skill_id: str,
    skill: SkillModel,
    admin: dict = Depends(verify_admin)
):
    data = skill.model_dump()
    data["id"] = skill_id

    result = await db.skills.replace_one(
        {"id": skill_id},
        data
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    return data


@api_router.delete("/skills/{skill_id}")
async def delete_skill(
    skill_id: str,
    admin: dict = Depends(verify_admin)
):
    result = await db.skills.delete_one(
        {"id": skill_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Skill not found"
        )

    return {
        "message": "Skill deleted successfully"
    }


# ============================================================
# RESEARCH
# ============================================================

@api_router.get(
    "/research",
    response_model=List[ResearchModel]
)
async def get_research():
    return await db.research.find(
        {},
        {"_id": 0}
    ).to_list(100)


@api_router.post(
    "/research",
    response_model=ResearchModel
)
async def create_research(
    research: ResearchModel,
    admin: dict = Depends(verify_admin)
):
    await db.research.insert_one(research.model_dump())
    return research


@api_router.put(
    "/research/{research_id}",
    response_model=ResearchModel
)
async def update_research(
    research_id: str,
    research: ResearchModel,
    admin: dict = Depends(verify_admin)
):
    data = research.model_dump()
    data["id"] = research_id

    result = await db.research.replace_one(
        {"id": research_id},
        data
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Research not found"
        )

    return data


@api_router.delete("/research/{research_id}")
async def delete_research(
    research_id: str,
    admin: dict = Depends(verify_admin)
):
    result = await db.research.delete_one(
        {"id": research_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Research not found"
        )

    return {
        "message": "Research deleted successfully"
    }


# ============================================================
# EDUCATION
# ============================================================

@api_router.get(
    "/education",
    response_model=List[EducationModel]
)
async def get_education():
    return await db.education.find(
        {},
        {"_id": 0}
    ).to_list(100)


@api_router.post(
    "/education",
    response_model=EducationModel
)
async def create_education(
    education: EducationModel,
    admin: dict = Depends(verify_admin)
):
    await db.education.insert_one(education.model_dump())
    return education


@api_router.put(
    "/education/{education_id}",
    response_model=EducationModel
)
async def update_education(
    education_id: str,
    education: EducationModel,
    admin: dict = Depends(verify_admin)
):
    data = education.model_dump()
    data["id"] = education_id

    result = await db.education.replace_one(
        {"id": education_id},
        data
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Education not found"
        )

    return data


@api_router.delete("/education/{education_id}")
async def delete_education(
    education_id: str,
    admin: dict = Depends(verify_admin)
):
    result = await db.education.delete_one(
        {"id": education_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Education not found"
        )

    return {
        "message": "Education deleted successfully"
    }


# ============================================================
# CERTIFICATIONS
# ============================================================

@api_router.get(
    "/certifications",
    response_model=List[CertificationModel]
)
async def get_certifications():
    return await db.certifications.find(
        {},
        {"_id": 0}
    ).to_list(100)


@api_router.post(
    "/certifications",
    response_model=CertificationModel
)
async def create_certification(
    certification: CertificationModel,
    admin: dict = Depends(verify_admin)
):
    await db.certifications.insert_one(
        certification.model_dump()
    )
    return certification


@api_router.put(
    "/certifications/{certification_id}",
    response_model=CertificationModel
)
async def update_certification(
    certification_id: str,
    certification: CertificationModel,
    admin: dict = Depends(verify_admin)
):
    data = certification.model_dump()
    data["id"] = certification_id

    result = await db.certifications.replace_one(
        {"id": certification_id},
        data
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Certification not found"
        )

    return data


@api_router.delete(
    "/certifications/{certification_id}"
)
async def delete_certification(
    certification_id: str,
    admin: dict = Depends(verify_admin)
):
    result = await db.certifications.delete_one(
        {"id": certification_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Certification not found"
        )

    return {
        "message": "Certification deleted successfully"
    }


# ============================================================
# CONTACTS
# ============================================================

@api_router.post("/contact")
async def submit_contact(contact: ContactCreate):
    doc = {
        "id": str(uuid.uuid4()),
        "name": contact.name,
        "email": contact.email,
        "subject": contact.subject,
        "message": contact.message,
        "createdAt": datetime.now(timezone.utc).isoformat(),
        "status": "unread"
    }

    await db.contacts.insert_one(doc)

    return {
        "message": "Message sent successfully!"
    }


@api_router.get("/contacts")
async def get_contacts(
    admin: dict = Depends(verify_admin)
):
    return await db.contacts.find(
        {},
        {"_id": 0}
    ).sort(
        "createdAt",
        -1
    ).to_list(200)


@api_router.delete("/contacts/{contact_id}")
async def delete_contact(
    contact_id: str,
    admin: dict = Depends(verify_admin)
):
    result = await db.contacts.delete_one(
        {"id": contact_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Contact not found"
        )

    return {
        "message": "Contact deleted successfully"
    }


# ============================================================
# DATABASE STATUS
# ============================================================

@api_router.get("/health")
async def health_check():
    try:
        await client.admin.command("ping")

        return {
            "status": "healthy",
            "database": "connected",
            "database_name": db_name
        }

    except Exception as e:
        raise HTTPException(
            status_code=503,
            detail=f"Database unavailable: {str(e)}"
        )


# ============================================================
# INCLUDE ROUTER + CORS
# ============================================================

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get(
        "CORS_ORIGINS",
        "http://localhost:3000"
    ).split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# SHUTDOWN
# ============================================================

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
