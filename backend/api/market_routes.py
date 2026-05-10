# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException, Query
# pyrefly: ignore [missing-import]
from pydantic import BaseModel
from datetime import datetime, timezone
from typing import Optional
from database import market_prices_collection

router = APIRouter(prefix="/api/market", tags=["Market Prices"])

class MarketPriceEntry(BaseModel):
    crop: str
    variety: str
    market: str
    price_per_quintal: float
    unit: str = "INR/Quintal"
    source: str = "Manual Entry"

@router.get("/prices")
async def get_market_prices(
    crop: Optional[str] = Query(None, description="Filter by crop name (e.g., Rice, Wheat)"),
    limit: int = Query(20, le=100, description="Max number of results to return")
):
    """
    Returns the latest daily market prices for all crops, or filtered by a specific crop.
    Documents are sorted by date descending (newest first).
    """
    query = {}
    if crop:
        query["crop"] = {"$regex": crop, "$options": "i"}  # Case-insensitive match
    
    cursor = market_prices_collection.find(query, {"_id": 0}).sort("date", -1).limit(limit)
    prices = await cursor.to_list(length=limit)
    
    if not prices:
        raise HTTPException(status_code=404, detail="No market price data found. Run the seed script: python ml/seed_market_prices.py")

    # Convert datetime to ISO string for JSON response
    for p in prices:
        if isinstance(p.get("date"), datetime):
            p["date"] = p["date"].strftime("%Y-%m-%d")

    return {"count": len(prices), "prices": prices}


@router.get("/prices/latest")
async def get_latest_prices():
    """
    Returns only today's most recent price for each crop.
    Useful for the main dashboard summary card.
    """
    pipeline = [
        {"$sort": {"date": -1}},
        {"$group": {
            "_id": "$crop",
            "crop": {"$first": "$crop"},
            "variety": {"$first": "$variety"},
            "market": {"$first": "$market"},
            "price_per_quintal": {"$first": "$price_per_quintal"},
            "unit": {"$first": "$unit"},
            "date": {"$first": "$date"}
        }},
        {"$sort": {"crop": 1}},
        {"$project": {"_id": 0}}
    ]
    results = await market_prices_collection.aggregate(pipeline).to_list(length=100)

    for r in results:
        if isinstance(r.get("date"), datetime):
            r["date"] = r["date"].strftime("%Y-%m-%d")

    return {"count": len(results), "prices": results}


@router.post("/prices/add")
async def add_market_price(entry: MarketPriceEntry):
    """
    Allows admin to manually add a new price entry for a crop.
    """
    doc = entry.model_dump()
    doc["date"] = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    
    result = await market_prices_collection.insert_one(doc)
    
    return {"message": "Price entry added successfully!", "id": str(result.inserted_id)}
