from pydantic import BaseModel

class FarmData(BaseModel):
    # Soil Health inputs (0-100 values mapping to 0-25 points)
    soil_fertility_index: float
    moisture_retention: float
    organic_matter_content: float
    
    # Climate Exposure (0-100 values mapping to 0-30 points)
    drought_probability: float
    rainfall_variability: float
    temperature_stress: float
    
    # Irrigation Reliability (0-100 values mapping to 0-20 points)
    water_availability: float
    irrigation_source_stability: float
    irrigation_method_efficiency: float
    
    # Crop Selection Risk (0-100 values mapping to 0-25 points)
    crop_climate_compatibility: float
    pest_vulnerability: float
    seasonal_yield_variability: float

class Indicator(BaseModel):
    score: float
    contribution: float
    explanation: str

class RiskAssessmentResponse(BaseModel):
    total_risk_score: float
    risk_category: str
    factors: dict[str, Indicator]
    explanations: list[str]
    recommendations: dict
