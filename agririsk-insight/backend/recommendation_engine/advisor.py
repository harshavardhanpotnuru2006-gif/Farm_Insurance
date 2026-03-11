def generate_recommendations(risk_score: float, factors: dict) -> dict:
    if risk_score <= 30:
        coverage = "Basic Crop Insurance Coverage"
        reasoning = "The farm operates under low risk conditions with stable environmental factors."
    elif risk_score <= 60:
        coverage = "Standard Crop Insurance & Weather Index Coverage"
        reasoning = "Moderate risk levels detected. A combination of standard yield protection and weather index coverage is recommended to hedge against climate variability."
    else:
        coverage = "Premium Coverage & Drought Protection Plan"
        reasoning = "High risk profile. Comprehensive multi-peril coverage and specific drought or pest riders are strongly advised due to significant environmental exposure."
        
    # Find the highest risk factor to add to the reasoning
    highest_factor = max(factors.items(), key=lambda x: x[1]["contribution"])
    factor_name = highest_factor[0]
    
    detailed_reasoning = f"{reasoning} This recommendation is specifically driven by elevated risk in the '{factor_name}' area."
    
    return {
        "recommended_coverage": coverage,
        "reasoning": detailed_reasoning
    }
