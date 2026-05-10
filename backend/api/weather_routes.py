import os
# pyrefly: ignore [missing-import]
import httpx
# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException, Query

router = APIRouter(prefix="/api/weather", tags=["Weather"])

WEATHER_API_KEY = os.getenv("OPENWEATHERMAP_API_KEY")
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

@router.get("/current")
async def get_current_weather(
    lat: float = Query(..., description="Latitude of the farm location"),
    lon: float = Query(..., description="Longitude of the farm location")
):
    """
    Fetches real-time weather data useful for Crop Recommendations logic and dashboard display.
    """
    if not WEATHER_API_KEY:
        raise HTTPException(status_code=500, detail="Weather API key not configured in .env")
        
    params = {
        "lat": lat,
        "lon": lon,
        "appid": WEATHER_API_KEY,
        "units": "metric"  # Standardize on Celsius
    }
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(BASE_URL, params=params)
            response.raise_for_status()
            data = response.json()
            
            # Restructure data to fit our Agricultural needs perfectly
            return {
                "temperature": data["main"]["temp"],
                "humidity": data["main"]["humidity"],
                "feels_like": data["main"]["feels_like"],
                "wind_speed": data["wind"]["speed"],
                "description": data["weather"][0]["description"].title(),
                "city": data.get("name", "Unknown Farm Area"),
                "rainfall_1h": data.get("rain", {}).get("1h", 0)  # Extract rain if currently raining
            }
            
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail="Failed to fetch data from OpenWeatherMap")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@router.get("/forecast")
async def get_weather_forecast(
    lat: float = Query(..., description="Latitude"),
    lon: float = Query(..., description="Longitude")
):
    """
    Fetches 5-day weather forecast (data every 3 hours) for agricultural planning.
    """
    if not WEATHER_API_KEY:
        raise HTTPException(status_code=500, detail="Weather API key not configured")
        
    params = {
        "lat": lat,
        "lon": lon,
        "appid": WEATHER_API_KEY,
        "units": "metric"
    }
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get("https://api.openweathermap.org/data/2.5/forecast", params=params)
            response.raise_for_status()
            data = response.json()
            
            # Map the 40 forecast points (every 3 hours)
            forecast_list = []
            for item in data["list"]:
                forecast_list.append({
                    "dt": item["dt"],
                    "date": item["dt_txt"],
                    "temp": item["main"]["temp"],
                    "humidity": item["main"]["humidity"],
                    "description": item["weather"][0]["description"].title(),
                    "icon": item["weather"][0]["icon"]
                })
            
            return {
                "city": data["city"]["name"],
                "country": data["city"]["country"],
                "forecast": forecast_list
            }
            
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail="Weather API error")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
