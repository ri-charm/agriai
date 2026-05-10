import os
import firebase_admin
from firebase_admin import credentials, auth
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# Path to the Firebase service account key
# We default to looking for "serviceAccountKey.json" in the backend directory
cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH", "serviceAccountKey.json")

# Initialize Firebase Admin app only once to prevent errors on hot-reloads
if not firebase_admin._apps:
    try:
        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)
        print("✅ Firebase Admin successfully initialized!")
    except Exception as e:
        print(f"⚠️ Warning: Could not initialize Firebase Admin. Ensure '{cred_path}' exists in the backend folder. Error details: {e}")

# HTTPBearer extracts the "Authorization: Bearer <token>" header
security = HTTPBearer()

async def verify_firebase_token(creds: HTTPAuthorizationCredentials = Depends(security)):
    """
    FastAPI Dependency to verify a Firebase ID Token.
    Use this to protect routes. Ex: `def my_route(user: dict = Depends(verify_firebase_token)):`
    """
    token = creds.credentials
    try:
        # Validate the token using Firebase Admin SDK
        decoded_token = auth.verify_id_token(token)
        return decoded_token  # Returns user payload (uid, phone, email, etc.)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid authentication credentials: {e}",
            headers={"WWW-Authenticate": "Bearer"},
        )
