import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi import APIRouter
from models.ml_requests import CropRequest, SeedRequest, PesticideRequest
from ml.crop_model import predict_crop
from ml.pesticide_recommender import get_pesticide_recommendation

router = APIRouter(prefix="/api/ml", tags=["Machine Learning"])

@router.post("/predict-crop")
async def predict_crop_endpoint(request: CropRequest):
    result = predict_crop(
        N=request.N, P=request.P, K=request.K,
        temperature=request.temperature, humidity=request.humidity,
        ph=request.ph, rainfall=request.rainfall
    )
    return result

@router.post("/recommend-seed")
async def recommend_seed(request: SeedRequest):
    # Seed recommendation is based on crop + season. Expandable with a dataset.
    seed_map = {
        "Rice": {"Kharif": "IR64 / Swarna", "Rabi": "Pusa 44"},
        "Wheat": {"Rabi": "HD 2967 / PBW 550"},
        "Cotton": {"Kharif": "Bt Cotton Hybrid"},
        "Maize": {"Kharif": "DHM 117", "Rabi": "Vivek QPM 9"},
    }
    crop = request.crop_name.title()
    seeds = seed_map.get(crop, {})
    recommended = seeds.get(request.season.title(), "Consult your local Krishi Vigyan Kendra (KVK) for specific seed advice.")
    return {
        "crop": crop,
        "season": request.season,
        "recommended_seed": recommended,
        "note": "For yield estimates, consult ICAR recommendations for your district."
    }

@router.post("/recommend-pesticide")
async def recommend_pesticide(request: PesticideRequest):
    return get_pesticide_recommendation(request.crop_name, request.disease_symptoms)

