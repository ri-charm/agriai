"""
Pesticide Recommendation Logic.
Returns pesticide suggestions based on crop name and symptoms entered by the farmer.
This uses a structured JSON knowledge base that can be expanded any time.
"""

PESTICIDE_DB = {
    "rice": {
        "leaf blight": {
            "pesticide": "Mancozeb 75% WP",
            "usage": "Mix 2g per liter of water and spray evenly on leaves.",
            "quantity_per_acre": "500g",
        },
        "blast": {
            "pesticide": "Tricyclazole 75% WP",
            "usage": "Mix 0.6g per liter of water, spray during early morning.",
            "quantity_per_acre": "300g",
        },
        "brown spot": {
            "pesticide": "Propiconazole 25% EC",
            "usage": "Mix 1ml per liter of water, spray at 15-day intervals.",
            "quantity_per_acre": "250ml",
        },
    },
    "cotton": {
        "bollworm": {
            "pesticide": "Chlorpyrifos 20% EC",
            "usage": "Mix 2ml per liter of water, spray in morning or evening.",
            "quantity_per_acre": "500ml",
        },
        "aphids": {
            "pesticide": "Imidacloprid 17.8% SL",
            "usage": "Mix 0.5ml per liter of water as a foliar spray.",
            "quantity_per_acre": "100ml",
        },
    },
    "wheat": {
        "rust": {
            "pesticide": "Tebuconazole 25.9% EC",
            "usage": "Mix 1ml per liter of water, spray at first sign of spots.",
            "quantity_per_acre": "200ml",
        },
        "powdery mildew": {
            "pesticide": "Sulfur 80% WG",
            "usage": "Mix 3g per liter of water, spray once a week.",
            "quantity_per_acre": "750g",
        },
    },
    "tomato": {
        "early blight": {
            "pesticide": "Chlorothalonil 75% WP",
            "usage": "Mix 2g per liter of water, spray every 7-10 days.",
            "quantity_per_acre": "500g",
        },
        "leaf curl virus": {
            "pesticide": "Imidacloprid 17.8% SL",
            "usage": "Spray to control whiteflies that spread the virus.",
            "quantity_per_acre": "100ml",
        },
    },
}

def get_pesticide_recommendation(crop_name: str, symptoms: str) -> dict:
    """
    Look up the pesticide database for a given crop and symptom string.
    Falls back to Gemini recommendation if crop/disease not found in the local database.
    """
    crop = crop_name.lower().strip()
    symptoms_lower = symptoms.lower().strip()

    crop_data = PESTICIDE_DB.get(crop)

    if not crop_data:
        return {
            "matched_disease": None,
            "recommended_pesticide": None,
            "usage_instructions": None,
            "quantity_per_acre": None,
            "note": f"Crop '{crop_name}' not yet in our local database. Please consult the AI Chatbot for custom advice."
        }

    # Find the best matching disease by scanning the symptoms string
    for disease, remedy in crop_data.items():
        if disease in symptoms_lower:
            return {
                "matched_disease": disease.title(),
                "recommended_pesticide": remedy["pesticide"],
                "usage_instructions": remedy["usage"],
                "quantity_per_acre": remedy["quantity_per_acre"],
                "note": "Recommendation from local agricultural database."
            }

    return {
        "matched_disease": "Unknown",
        "recommended_pesticide": None,
        "usage_instructions": None,
        "quantity_per_acre": None,
        "note": f"Disease not recognized for '{crop_name}'. Please describe symptoms in the AI Chatbot for personalized advice."
    }
