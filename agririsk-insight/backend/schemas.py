from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class EmployeeBase(BaseModel):
    name: str
    email: str
    role: str = "officer"

class EmployeeCreate(EmployeeBase):
    password: str

class Employee(EmployeeBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class FarmerBase(BaseModel):
    farmer_name: str
    location: str
    farm_size: float
    contact_number: str

class FarmerCreate(FarmerBase):
    pass

class Farmer(FarmerBase):
    id: int
    created_by_employee: Optional[int]
    class Config:
        from_attributes = True

class CropAssessmentBase(BaseModel):
    crop_type: str
    soil_type: str
    rainfall: float
    temperature: float
    pest_history: float
    yield_history: float

class CropAssessmentCreate(CropAssessmentBase):
    farmer_id: int

class CropAssessment(CropAssessmentBase):
    id: int
    farmer_id: int
    risk_score: float
    premium: float
    class Config:
        from_attributes = True

class PolicyBase(BaseModel):
    farmer_id: int
    risk_score: float
    premium: float

class PolicyCreate(PolicyBase):
    pass

class Policy(PolicyBase):
    id: int
    approval_status: str
    approved_by: Optional[int]
    class Config:
        from_attributes = True

class ClaimBase(BaseModel):
    policy_id: int
    claim_amount: float
    damage_description: str

class ClaimCreate(ClaimBase):
    pass

class Claim(ClaimBase):
    id: int
    verification_status: str
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    employee_id: int
    name: str

class SoilAnalysisRequest(BaseModel):
    soil_type: str
    ph: float
    nitrogen: float
    phosphorus: float
    potassium: float
    organic_carbon: float
    moisture: float
    water_retention: float
    
class SoilNutrientProfile(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    organic_carbon: float
    moisture_retention: float

class SoilMoistureProfile(BaseModel):
    depth_0_10: float
    depth_10_30: float
    depth_30_60: float
    depth_60_100: float
    
class SoilAnalysisResponse(BaseModel):
    soil_score: float
    soil_risk_level: str
    nutrient_profile: SoilNutrientProfile
    moisture_depth_profile: SoilMoistureProfile
    insight: str
