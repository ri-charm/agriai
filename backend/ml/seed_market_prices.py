"""
Script to seed MongoDB with sample daily market price data.
Run once to populate the database: python ml/seed_market_prices.py
Prices are in INR per Quintal (100 kg), as used in Indian agricultural markets (mandis).
"""

import asyncio
from datetime import datetime, timedelta, timezone
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from database import market_prices_collection, client

SAMPLE_PRICES = [
    {"crop": "Rice", "variety": "Common", "market": "Hyderabad Mandi"},
    {"crop": "Wheat", "variety": "Sharbati", "market": "Kurnool Mandi"},
    {"crop": "Cotton", "variety": "Medium Staple", "market": "Guntur Mandi"},
    {"crop": "Tomato", "variety": "Hybrid", "market": "Warangal Mandi"},
    {"crop": "Maize", "variety": "Yellow", "market": "Nizamabad Mandi"},
    {"crop": "Onion", "variety": "Red", "market": "Kurnool Mandi"},
    {"crop": "Groundnut", "variety": "Bold", "market": "Anantapur Mandi"},
    {"crop": "Soybean", "variety": "Yellow", "market": "Hyderabad Mandi"},
    {"crop": "Turmeric", "variety": "Finger", "market": "Nizamabad Mandi"},
    {"crop": "Chilli", "variety": "Guntur Sannam", "market": "Guntur Mandi"},
]

# Starting prices in INR per Quintal
BASE_PRICES = {
    "Rice": 2200, "Wheat": 2150, "Cotton": 6500, "Tomato": 1200,
    "Maize": 1800, "Onion": 2500, "Groundnut": 5800, "Soybean": 4100,
    "Turmeric": 7500, "Chilli": 12000,
}

async def seed():
    """Insert 7 days of historical prices for each crop."""
    import random
    docs = []
    today = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    
    for day_offset in range(7, -1, -1):  # Last 7 days including today
        date = today - timedelta(days=day_offset)
        for item in SAMPLE_PRICES:
            base = BASE_PRICES[item["crop"]]
            fluctuation = random.uniform(-0.05, 0.05)  # ±5% daily change
            price = round(base * (1 + fluctuation), 2)
            docs.append({
                "crop": item["crop"],
                "variety": item["variety"],
                "market": item["market"],
                "price_per_quintal": price,
                "unit": "INR/Quintal",
                "date": date,
                "source": "Manual Dataset"
            })
    
    # Clear old seeded data and insert fresh
    await market_prices_collection.delete_many({"source": "Manual Dataset"})
    await market_prices_collection.insert_many(docs)
    print(f"[OK] Seeded {len(docs)} market price records into MongoDB!")
    
    # Create index for fast querying
    await market_prices_collection.create_index([("crop", 1), ("date", -1)])
    print("[OK] Created index on (crop, date)")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed())
