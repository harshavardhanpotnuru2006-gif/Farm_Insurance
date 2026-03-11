import random
from api.schemas import FarmData

def generate_synthetic_farms(count: int = 3) -> list[dict]:
    farms = []
    names = ["Green Acres Farm", "Sunny Valley Agricultural", "Riverbed Croplands", "Highland Terraces", "Prairie Winds Estate"]
    
    for i in range(count):
        farm_name = random.choice(names) if i < len(names) else f"Synthetic Farm {i+1}"
        names.remove(farm_name) if farm_name in names else None
        
        # Randomize farm attributes
        data = FarmData(
            soil_fertility_index=random.uniform(40.0, 95.0),
            moisture_retention=random.uniform(30.0, 90.0),
            organic_matter_content=random.uniform(20.0, 85.0),
            drought_probability=random.uniform(5.0, 60.0),
            rainfall_variability=random.uniform(10.0, 80.0),
            temperature_stress=random.uniform(15.0, 70.0),
            water_availability=random.uniform(40.0, 100.0),
            irrigation_source_stability=random.uniform(50.0, 95.0),
            irrigation_method_efficiency=random.uniform(30.0, 90.0),
            crop_climate_compatibility=random.uniform(55.0, 95.0),
            pest_vulnerability=random.uniform(10.0, 75.0),
            seasonal_yield_variability=random.uniform(15.0, 65.0)
        )
        
        farms.append({
            "id": f"FARM-{random.randint(1000, 9999)}",
            "name": farm_name,
            "crop_type": random.choice(["Wheat", "Corn", "Soybeans", "Rice", "Cotton"]),
            "data": data.model_dump()
        })
        
    return farms
