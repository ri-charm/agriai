# pyrefly: ignore [missing-import]
from pydantic import BaseModel

class CropRequest(BaseModel):
    N: int
    P: int
    K: int
    temperature: float
    humidity: float
    ph: float
    rainfall: float

class SeedRequest(BaseModel):
    crop_name: str
    season: str
    soil_type: str

class PesticideRequest(BaseModel):
    crop_name: str
    disease_symptoms: str
