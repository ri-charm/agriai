import os
# pyrefly: ignore [missing-import]
import certifi
# pyrefly: ignore [missing-import]
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

# Load environment variables from the .env file
load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI")

if not MONGODB_URI:
    raise ValueError("MONGODB_URI environment variable not defined. Check your .env file.")

# Create the Async Motor Client with standard TLS options for Windows compatibility
client = AsyncIOMotorClient(
    MONGODB_URI,
    tls=True,
    tlsCAFile=certifi.where(),
    tlsAllowInvalidCertificates=True
)

# Connect to the database
db = client["agriai_db"]

# Below we can create specific uninitialized collections as properties
users_collection = db["users"]
chat_history_collection = db["chat_history"]
market_prices_collection = db["market_prices"]
