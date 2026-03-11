from api.schemas import FarmData

def calculate_soil_health_risk(data: FarmData) -> dict:
    # Soil Health (0-25 points) - Lower values = Higher risk
    # We want low fertility, low moisture, low organic matter to yield HIGH points (risk)
    
    fertility_risk = 100 - data.soil_fertility_index
    moisture_risk = 100 - data.moisture_retention
    organic_risk = 100 - data.organic_matter_content
    
    avg_soil_risk = (fertility_risk + moisture_risk + organic_risk) / 3.0
    
    # Scale 0-100 down to 0-25 points
    contribution = avg_soil_risk * 0.25
    
    return {
        "score": avg_soil_risk,
        "contribution": contribution,
        "explanation": f"Soil health contributes {contribution:.1f} points to risk due to fertility ({data.soil_fertility_index}), moisture ({data.moisture_retention}), and organic matter ({data.organic_matter_content})."
    }

def calculate_climate_exposure_risk(data: FarmData) -> dict:
    # Climate Exposure (0-30 points) - Higher values = Higher risk
    # High drought prob, high rainfall variability, high temp stress -> HIGH points
    
    avg_climate_risk = (data.drought_probability + data.rainfall_variability + data.temperature_stress) / 3.0
    
    # Scale 0-100 down to 0-30 points
    contribution = avg_climate_risk * 0.30
    
    return {
        "score": avg_climate_risk,
        "contribution": contribution,
        "explanation": f"Climate exposure contributes {contribution:.1f} points to risk driven by drought probability ({data.drought_probability}%) and temperature stress."
    }

def calculate_irrigation_reliability_risk(data: FarmData) -> dict:
    # Irrigation Reliability (0-20 points) - Lower values = Higher risk
    
    water_avail_risk = 100 - data.water_availability
    source_risk = 100 - data.irrigation_source_stability
    eff_risk = 100 - data.irrigation_method_efficiency
    
    avg_irrigation_risk = (water_avail_risk + source_risk + eff_risk) / 3.0
    
    # Scale 0-100 down to 0-20 points
    contribution = avg_irrigation_risk * 0.20
    
    return {
        "score": avg_irrigation_risk,
        "contribution": contribution,
        "explanation": f"Irrigation limits contribute {contribution:.1f} points to risk due to water availability ({data.water_availability}) and source stability."
    }

def calculate_crop_selection_risk(data: FarmData) -> dict:
    # Crop Selection Risk (0-25 points) - Lower compatibility/Higher vulnerability = Higher risk
    
    compat_risk = 100 - data.crop_climate_compatibility
    pest_risk = data.pest_vulnerability # higher is worse
    yield_var_risk = data.seasonal_yield_variability # higher is worse
    
    avg_crop_risk = (compat_risk + pest_risk + yield_var_risk) / 3.0
    
    # Scale 0-100 down to 0-25 points
    contribution = avg_crop_risk * 0.25
    
    return {
        "score": avg_crop_risk,
        "contribution": contribution,
        "explanation": f"Crop selection contributes {contribution:.1f} points to risk based on pest vulnerability and climate compatibility."
    }

def calculate_overall_risk(data: FarmData) -> dict:
    soil_risk = calculate_soil_health_risk(data)
    climate_risk = calculate_climate_exposure_risk(data)
    irrigation_risk = calculate_irrigation_reliability_risk(data)
    crop_risk = calculate_crop_selection_risk(data)
    
    total_score = soil_risk["contribution"] + climate_risk["contribution"] + irrigation_risk["contribution"] + crop_risk["contribution"]
    
    if total_score <= 30:
        category = "Low Risk"
    elif total_score <= 60:
        category = "Medium Risk"
    else:
        category = "High Risk"
        
    return {
        "total_risk_score": total_score,
        "risk_category": category,
        "factors": {
            "Soil Health": soil_risk,
            "Climate Exposure": climate_risk,
            "Irrigation Reliability": irrigation_risk,
            "Crop Selection": crop_risk
        },
        "explanations": [
            soil_risk["explanation"],
            climate_risk["explanation"],
            irrigation_risk["explanation"],
            crop_risk["explanation"]
        ]
    }
