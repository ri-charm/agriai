import asyncio
import os
# pyrefly: ignore [missing-import]
import certifi
import ssl
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()
uri = os.getenv("MONGODB_URI")

async def test():
    print(f"Connecting to: {uri[:30]}...")
    # Use standard tls parameters that Motor/PyMongo expect
    client = AsyncIOMotorClient(
        uri, 
        tls=True, 
        tlsCAFile=certifi.where(), 
        tlsAllowInvalidCertificates=True,
        serverSelectionTimeoutMS=5000
    )
    try:
        await client.admin.command('ping')
        print("✅ Ping successful!")
    except Exception as e:
        print(f"❌ Ping failed: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(test())
