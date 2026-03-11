from api.schemas import FarmData

def apply_scenarios(data: FarmData, scenarios: list[str]) -> FarmData:
    """
    Applies situational multipliers to the base farm data based on active scenarios.
    Returns a modified FarmData object.
    
    Available scenarios: "drought", "rainfall_reduction", "pest_outbreak"
    """
    
    # Create a copy of the data using model_dump to avoid mutating the original
    modified_data_dict = data.model_dump()
    
    if "drought" in scenarios:
        # Drought Scenario: rainfall reduced, soil moisture decreases, irrigation demand increases
        modified_data_dict["drought_probability"] = min(100.0, modified_data_dict["drought_probability"] + 40.0)
        modified_data_dict["moisture_retention"] = max(0.0, modified_data_dict["moisture_retention"] - 30.0)
        modified_data_dict["water_availability"] = max(0.0, modified_data_dict["water_availability"] - 25.0)
        
    if "rainfall_reduction" in scenarios:
        # Rainfall Reduction Scenario: rainfall variability increases, yield uncertainty increases
        modified_data_dict["rainfall_variability"] = min(100.0, modified_data_dict["rainfall_variability"] + 35.0)
        modified_data_dict["seasonal_yield_variability"] = min(100.0, modified_data_dict["seasonal_yield_variability"] + 20.0)
        
    if "pest_outbreak" in scenarios:
        # Pest Outbreak: crop vulnerability increases, potential yield decreases
        modified_data_dict["pest_vulnerability"] = min(100.0, modified_data_dict["pest_vulnerability"] + 45.0)
        modified_data_dict["seasonal_yield_variability"] = min(100.0, modified_data_dict["seasonal_yield_variability"] + 25.0)
        
    return FarmData(**modified_data_dict)
