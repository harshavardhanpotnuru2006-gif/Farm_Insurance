from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List

import models, schemas, auth
from database import SessionLocal, engine, get_db

# Create all tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AgriRisk Insight API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/login")

def get_current_employee(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    try:
        employee_id = int(token)
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    employee = db.query(models.Employee).filter(models.Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=401, detail="Employee not found")
    return employee


@app.on_event("startup")
def create_admin():
    db = SessionLocal()
    admin = db.query(models.Employee).filter(models.Employee.email == "admin").first()
    if not admin:
        hashed_password = auth.get_password_hash("admin123")
        admin = models.Employee(name="Admin User", email="admin", password_hash=hashed_password, role="admin")
        db.add(admin)
        db.commit()
    db.close()


@app.post("/api/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    employee = db.query(models.Employee).filter(models.Employee.email == form_data.username).first()
    if not employee or not auth.verify_password(form_data.password, employee.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    # We use a simple token strategy for the prototype (token = employee_id)
    return {
        "access_token": str(employee.id), 
        "token_type": "bearer",
        "employee_id": employee.id,
        "name": employee.name
    }

@app.post("/api/logout")
def logout():
    return {"message": "Successfully logged out"}

@app.post("/api/farmer", response_model=schemas.Farmer)
def create_farmer(farmer: schemas.FarmerCreate, db: Session = Depends(get_db), current_employee: models.Employee = Depends(get_current_employee)):
    db_farmer = models.Farmer(**farmer.dict(), created_by_employee=current_employee.id)
    db.add(db_farmer)
    db.commit()
    db.refresh(db_farmer)
    return db_farmer

@app.get("/api/farmers", response_model=List[schemas.Farmer])
def get_farmers(db: Session = Depends(get_db)):
    return db.query(models.Farmer).all()

@app.post("/api/risk-calc")
def calculate_risk(data: schemas.CropAssessmentCreate):
    # Mock calculation logic
    climate_exposure = min(100, max(0, abs(data.temperature - 25) * 3 + abs(data.rainfall - 800) * 0.05))
    soil_health = 20 if data.soil_type.lower() == "alluvial" else 60
    pest_impact = data.pest_history * 0.8
    yield_health = max(0, 100 - (data.yield_history * 10)) # Assuming 10 is high yield
    
    # Risk Score = 0.35 × Climate + 0.25 × Soil + 0.20 × Pest + 0.20 × Yield
    risk_score = (0.35 * climate_exposure) + (0.25 * soil_health) + (0.20 * pest_impact) + (0.20 * yield_health)
    risk_score = min(100, max(0, risk_score))
    
    premium = 2000 + (risk_score * 150)
    
    category = "Low" if risk_score < 30 else "Medium" if risk_score < 60 else "High"
    
    return {
        "risk_score": round(risk_score, 2),
        "risk_category": category,
        "premium": round(premium, 2),
        "factors": {
            "climate_exposure": round(climate_exposure, 2),
            "soil_health": round(soil_health, 2),
            "pest_impact": round(pest_impact, 2),
            "yield_vulnerability": round(yield_health, 2)
        }
    }

@app.post("/api/crop-assessment", response_model=schemas.CropAssessment)
def create_crop_assessment(assessment: schemas.CropAssessmentCreate, db: Session = Depends(get_db)):
    # Calculate score before saving
    calc = calculate_risk(assessment)
    
    db_assessment = models.CropAssessment(
        **assessment.dict(),
        risk_score=calc["risk_score"],
        premium=calc["premium"]
    )
    db.add(db_assessment)
    db.commit()
    db.refresh(db_assessment)
    return db_assessment

@app.get("/api/crop-assessment/{id}", response_model=schemas.CropAssessment)
def get_crop_assessment(id: int, db: Session = Depends(get_db)):
    assessment = db.query(models.CropAssessment).filter(models.CropAssessment.id == id).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")
    return assessment

@app.post("/api/policy", response_model=schemas.Policy)
def create_policy(policy: schemas.PolicyCreate, db: Session = Depends(get_db)):
    db_policy = models.Policy(**policy.dict())
    db.add(db_policy)
    db.commit()
    db.refresh(db_policy)
    return db_policy

@app.post("/api/policy/approve")
def approve_policy(policy_id: int, db: Session = Depends(get_db), current_employee: models.Employee = Depends(get_current_employee)):
    policy = db.query(models.Policy).filter(models.Policy.id == policy_id).first()
    if not policy:
        raise HTTPException(status_code=404, detail="Policy not found")
    policy.approval_status = "approved"
    policy.approved_by = current_employee.id
    db.commit()
    return {"message": "Policy approved successfully", "policy_id": policy_id}

@app.post("/api/claim", response_model=schemas.Claim)
def create_claim(claim: schemas.ClaimCreate, db: Session = Depends(get_db)):
    db_claim = models.Claim(**claim.dict())
    db.add(db_claim)
    db.commit()
    db.refresh(db_claim)
    return db_claim

@app.post("/api/claim/verify")
def verify_claim(claim_id: int, status: str, db: Session = Depends(get_db)):
    claim = db.query(models.Claim).filter(models.Claim.id == claim_id).first()
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found")
    claim.verification_status = status
    db.commit()
    return {"message": f"Claim {status} successfully", "claim_id": claim_id}

@app.post("/api/llm-analysis")
def llm_analysis(data: dict):
    # Simulated LLM response based on risk score
    score = data.get("risk_score", 50)
    
    if score > 60:
        explanation = f"LLM Insight: The farm shows HIGH insurance risk ({score}/100) due to significant environmental instability. The extreme climate exposure and historical vulnerabilities heavily impact the score. Recommend immediate comprehensive coverage."
    elif score > 30:
        explanation = f"LLM Insight: The farm shows MODERATE insurance risk ({score}/100) due to varied climate conditions. Soil fertility remains stable, anchoring the total risk securely above critical thresholds. Standard coverage is recommended."
    else:
        explanation = f"LLM Insight: The farm shows LOW insurance risk ({score}/100) due to extremely stable environmental factors and strong soil health. Excellent operational reliability translates into highly favorable premium generation."
        
    return {"explanation": explanation}

@app.post("/api/soil-analysis", response_model=schemas.SoilAnalysisResponse)
def analyze_soil(data: schemas.SoilAnalysisRequest):
    # Normalize Nutrients (assume ideal NPK is around 100)
    n_score = min(data.nitrogen / 100, 1.0) * 100
    p_score = min(data.phosphorus / 100, 1.0) * 100
    k_score = min(data.potassium / 100, 1.0) * 100
    nutrient_balance = (n_score + p_score + k_score) / 3
    
    # pH suitability (6.0 - 7.5 is ideal)
    ph_dist = abs(data.ph - 6.8)
    ph_score = max(0, 100 - (ph_dist * 20))
    
    # Organic Carbon (Ideal > 2.0%)
    oc_score = min(data.organic_carbon / 2.5, 1.0) * 100
    
    # Soil Type Base
    type_scores = {"loamy": 90, "alluvial": 85, "black": 75, "red": 60, "laterite": 50}
    type_score = type_scores.get(data.soil_type.lower(), 50)
    
    # Moisture Retention
    retention_score = min(data.water_retention / 80, 1.0) * 100
    
    # Formula: 0.25*(Nutrient) + 0.25*(Moisture) + 0.20*(OC) + 0.15*(pH) + 0.15*(Type)
    soil_score = (0.25 * nutrient_balance) + (0.25 * retention_score) + (0.20 * oc_score) + (0.15 * ph_score) + (0.15 * type_score)
    soil_score = round(min(100, max(0, soil_score)), 1)
    
    if soil_score > 75:
        risk_level = "Low"
        insight = f"The {data.soil_type} soil shows robust health (Score: {soil_score}). Balanced macronutrients and a pH of {data.ph} create strong disease resistance and high yield potential."
    elif soil_score > 40:
        risk_level = "Moderate"
        insight = f"The {data.soil_type} soil shows moderate health (Score: {soil_score}). Consider amending organic carbon ({data.organic_carbon}%) to improve the {data.water_retention}% moisture retention capability."
    else:
        risk_level = "High"
        insight = f"The {data.soil_type} soil implies high agricultural risk (Score: {soil_score}). Severe chemical imbalances or poor moisture retention require immediate agronomical intervention before underwriting."
        
    return {
        "soil_score": soil_score,
        "soil_risk_level": risk_level,
        "nutrient_profile": {
            "nitrogen": data.nitrogen,
            "phosphorus": data.phosphorus,
            "potassium": data.potassium,
            "organic_carbon": data.organic_carbon * 10,  # Scaled for radar chart visualization
            "moisture_retention": data.water_retention
        },
        "moisture_depth_profile": {
            "depth_0_10": data.moisture,
            "depth_10_30": min(100, data.moisture * 1.15),
            "depth_30_60": min(100, data.moisture * 1.30),
            "depth_60_100": min(100, data.moisture * 1.45)
        },
        "insight": insight
    }
