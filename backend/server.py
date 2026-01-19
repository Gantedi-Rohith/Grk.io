from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import json
import bcrypt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# File paths
DATA_DIR = ROOT_DIR / 'data'
PORTFOLIO_FILE = DATA_DIR / 'portfolio.json'
CREDENTIALS_FILE = DATA_DIR / 'credentials.json'

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Helper functions
def read_json(file_path: Path) -> dict:
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        logger.error(f"Error reading {file_path}: {e}")
        raise HTTPException(status_code=500, detail=f"Error reading file: {str(e)}")

def write_json(file_path: Path, data: dict):
    try:
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2)
    except Exception as e:
        logger.error(f"Error writing {file_path}: {e}")
        raise HTTPException(status_code=500, detail=f"Error writing file: {str(e)}")

# ==================== PYDANTIC MODELS ====================
class LoginRequest(BaseModel):
    username: str
    password: str

class ChangePasswordRequest(BaseModel):
    currentPassword: str
    newPassword: str

class PersonalInfo(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    tagline: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    birthday: Optional[str] = None
    age: Optional[int] = None
    degree: Optional[str] = None
    bio: Optional[str] = None
    resumeUrl: Optional[str] = None
    social: Optional[Dict[str, str]] = None

class Skill(BaseModel):
    name: str
    level: int
    category: str
    id: Optional[int] = None

class Experience(BaseModel):
    id: Optional[int] = None
    title: str
    company: str
    location: Optional[str] = None
    period: str
    description: str
    responsibilities: Optional[List[str]] = []

class Project(BaseModel):
    id: Optional[int] = None
    name: str
    description: str
    technologies: Optional[List[str]] = []
    image: Optional[str] = None
    link: Optional[str] = None

class Service(BaseModel):
    id: Optional[int] = None
    title: str
    icon: Optional[str] = None
    description: str

class Education(BaseModel):
    id: Optional[int] = None
    degree: str
    institution: str
    period: str
    logo: Optional[str] = None

class Stat(BaseModel):
    label: str
    value: int

# ==================== AUTH ROUTES ====================
@api_router.post("/auth/login")
async def login(request: LoginRequest):
    try:
        credentials = read_json(CREDENTIALS_FILE)
        if request.username == credentials.get('username'):
            stored_hash = credentials.get('password', '').encode('utf-8')
            if bcrypt.checkpw(request.password.encode('utf-8'), stored_hash):
                return {"success": True, "message": "Login successful"}
        raise HTTPException(status_code=401, detail="Invalid credentials")
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {e}")
        raise HTTPException(status_code=500, detail="Server error")

@api_router.post("/auth/change-password")
async def change_password(request: ChangePasswordRequest):
    try:
        credentials = read_json(CREDENTIALS_FILE)
        stored_hash = credentials.get('password', '').encode('utf-8')
        
        if not bcrypt.checkpw(request.currentPassword.encode('utf-8'), stored_hash):
            raise HTTPException(status_code=401, detail="Current password is incorrect")
        
        new_hash = bcrypt.hashpw(request.newPassword.encode('utf-8'), bcrypt.gensalt())
        credentials['password'] = new_hash.decode('utf-8')
        write_json(CREDENTIALS_FILE, credentials)
        
        return {"success": True, "message": "Password changed successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Change password error: {e}")
        raise HTTPException(status_code=500, detail="Server error")

# ==================== PORTFOLIO DATA ROUTES ====================
@api_router.get("/portfolio")
async def get_portfolio():
    return read_json(PORTFOLIO_FILE)

@api_router.put("/portfolio/personal-info")
async def update_personal_info(info: PersonalInfo):
    data = read_json(PORTFOLIO_FILE)
    update_dict = {k: v for k, v in info.model_dump().items() if v is not None}
    data['personalInfo'] = {**data.get('personalInfo', {}), **update_dict}
    write_json(PORTFOLIO_FILE, data)
    return {"success": True, "data": data['personalInfo']}

@api_router.put("/portfolio/stats")
async def update_stats(stats: List[Stat]):
    data = read_json(PORTFOLIO_FILE)
    data['stats'] = [s.model_dump() for s in stats]
    write_json(PORTFOLIO_FILE, data)
    return {"success": True, "data": data['stats']}

# ==================== SKILLS ROUTES ====================
@api_router.get("/portfolio/skills")
async def get_skills():
    data = read_json(PORTFOLIO_FILE)
    return data.get('skills', [])

@api_router.post("/portfolio/skills")
async def create_skill(skill: Skill):
    data = read_json(PORTFOLIO_FILE)
    new_skill = skill.model_dump()
    new_skill['id'] = int(datetime.now().timestamp() * 1000) if not new_skill.get('id') else new_skill['id']
    data['skills'].append(new_skill)
    write_json(PORTFOLIO_FILE, data)
    return {"success": True, "data": new_skill}

@api_router.put("/portfolio/skills/{name}")
async def update_skill(name: str, skill: Skill):
    data = read_json(PORTFOLIO_FILE)
    for i, s in enumerate(data['skills']):
        if s['name'] == name:
            data['skills'][i] = {**s, **{k: v for k, v in skill.model_dump().items() if v is not None}}
            write_json(PORTFOLIO_FILE, data)
            return {"success": True, "data": data['skills'][i]}
    raise HTTPException(status_code=404, detail="Skill not found")

@api_router.delete("/portfolio/skills/{name}")
async def delete_skill(name: str):
    data = read_json(PORTFOLIO_FILE)
    data['skills'] = [s for s in data['skills'] if s['name'] != name]
    write_json(PORTFOLIO_FILE, data)
    return {"success": True}

# ==================== EXPERIENCE ROUTES ====================
@api_router.get("/portfolio/experience")
async def get_experience():
    data = read_json(PORTFOLIO_FILE)
    return data.get('experience', [])

@api_router.post("/portfolio/experience")
async def create_experience(exp: Experience):
    data = read_json(PORTFOLIO_FILE)
    new_exp = exp.model_dump()
    new_exp['id'] = int(datetime.now().timestamp() * 1000) if not new_exp.get('id') else new_exp['id']
    data['experience'].append(new_exp)
    write_json(PORTFOLIO_FILE, data)
    return {"success": True, "data": new_exp}

@api_router.put("/portfolio/experience/{id}")
async def update_experience(id: int, exp: Experience):
    data = read_json(PORTFOLIO_FILE)
    for i, e in enumerate(data['experience']):
        if e['id'] == id:
            data['experience'][i] = {**e, **{k: v for k, v in exp.model_dump().items() if v is not None}}
            write_json(PORTFOLIO_FILE, data)
            return {"success": True, "data": data['experience'][i]}
    raise HTTPException(status_code=404, detail="Experience not found")

@api_router.delete("/portfolio/experience/{id}")
async def delete_experience(id: int):
    data = read_json(PORTFOLIO_FILE)
    data['experience'] = [e for e in data['experience'] if e['id'] != id]
    write_json(PORTFOLIO_FILE, data)
    return {"success": True}

# ==================== PROJECTS ROUTES ====================
@api_router.get("/portfolio/projects")
async def get_projects():
    data = read_json(PORTFOLIO_FILE)
    return data.get('projects', [])

@api_router.post("/portfolio/projects")
async def create_project(project: Project):
    data = read_json(PORTFOLIO_FILE)
    new_project = project.model_dump()
    new_project['id'] = int(datetime.now().timestamp() * 1000) if not new_project.get('id') else new_project['id']
    data['projects'].append(new_project)
    write_json(PORTFOLIO_FILE, data)
    return {"success": True, "data": new_project}

@api_router.put("/portfolio/projects/{id}")
async def update_project(id: int, project: Project):
    data = read_json(PORTFOLIO_FILE)
    for i, p in enumerate(data['projects']):
        if p['id'] == id:
            data['projects'][i] = {**p, **{k: v for k, v in project.model_dump().items() if v is not None}}
            write_json(PORTFOLIO_FILE, data)
            return {"success": True, "data": data['projects'][i]}
    raise HTTPException(status_code=404, detail="Project not found")

@api_router.delete("/portfolio/projects/{id}")
async def delete_project(id: int):
    data = read_json(PORTFOLIO_FILE)
    data['projects'] = [p for p in data['projects'] if p['id'] != id]
    write_json(PORTFOLIO_FILE, data)
    return {"success": True}

# ==================== SERVICES ROUTES ====================
@api_router.get("/portfolio/services")
async def get_services():
    data = read_json(PORTFOLIO_FILE)
    return data.get('services', [])

@api_router.post("/portfolio/services")
async def create_service(service: Service):
    data = read_json(PORTFOLIO_FILE)
    new_service = service.model_dump()
    new_service['id'] = int(datetime.now().timestamp() * 1000) if not new_service.get('id') else new_service['id']
    data['services'].append(new_service)
    write_json(PORTFOLIO_FILE, data)
    return {"success": True, "data": new_service}

@api_router.put("/portfolio/services/{id}")
async def update_service(id: int, service: Service):
    data = read_json(PORTFOLIO_FILE)
    for i, s in enumerate(data['services']):
        if s['id'] == id:
            data['services'][i] = {**s, **{k: v for k, v in service.model_dump().items() if v is not None}}
            write_json(PORTFOLIO_FILE, data)
            return {"success": True, "data": data['services'][i]}
    raise HTTPException(status_code=404, detail="Service not found")

@api_router.delete("/portfolio/services/{id}")
async def delete_service(id: int):
    data = read_json(PORTFOLIO_FILE)
    data['services'] = [s for s in data['services'] if s['id'] != id]
    write_json(PORTFOLIO_FILE, data)
    return {"success": True}

# ==================== EDUCATION ROUTES ====================
@api_router.get("/portfolio/education")
async def get_education():
    data = read_json(PORTFOLIO_FILE)
    return data.get('education', [])

@api_router.post("/portfolio/education")
async def create_education(edu: Education):
    data = read_json(PORTFOLIO_FILE)
    new_edu = edu.model_dump()
    new_edu['id'] = int(datetime.now().timestamp() * 1000) if not new_edu.get('id') else new_edu['id']
    data['education'].append(new_edu)
    write_json(PORTFOLIO_FILE, data)
    return {"success": True, "data": new_edu}

@api_router.put("/portfolio/education/{id}")
async def update_education(id: int, edu: Education):
    data = read_json(PORTFOLIO_FILE)
    for i, e in enumerate(data['education']):
        if e['id'] == id:
            data['education'][i] = {**e, **{k: v for k, v in edu.model_dump().items() if v is not None}}
            write_json(PORTFOLIO_FILE, data)
            return {"success": True, "data": data['education'][i]}
    raise HTTPException(status_code=404, detail="Education not found")

@api_router.delete("/portfolio/education/{id}")
async def delete_education(id: int):
    data = read_json(PORTFOLIO_FILE)
    data['education'] = [e for e in data['education'] if e['id'] != id]
    write_json(PORTFOLIO_FILE, data)
    return {"success": True}

# ==================== HEALTH CHECK ====================
@api_router.get("/health")
async def health_check():
    return {"status": "ok"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import datetime for ID generation
from datetime import datetime
