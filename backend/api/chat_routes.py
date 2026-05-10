import os
# pyrefly: ignore [missing-import]
from google import genai
# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/api/chat", tags=["AI Chatbot"])

# Load and configure the Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

class ChatRequest(BaseModel):
    message: str
    language: str = "English"  # "English" or "Telugu"

# The system prompt ensures structured, context-aware answers formatting
SYSTEM_INSTRUCTION = """
You are an expert Agricultural Assistant AI designed to help farmers in India.
Your expertise strictly spans:
1. Modern farming techniques
2. Crop and seed recommendations based on data
3. Precision pesticide usage
4. Indian Government Agricultural Schemes (PM Kisan, Subsidies, etc.)

If the user's input implies they are asking about government schemes (like PM Kisan), return a structured answer using exactly this format:
📌 Scheme: [Name]
✅ Eligibility: [Brief criteria]
📄 Required Documents:\n- [Item 1]\n- [Item 2]
🪜 Steps to Apply:\n1. [Step 1]\n2. [Step 2]

Always reply clearly, accurately, and politely. Be practical and empathetic.
"""

@router.post("/message")
async def chat_with_bot(request: ChatRequest):
    """
    Accepts user prompts for farming assistance and returns AI-generated advice.
    Injects contextual language prompts internally based on user's selected language.
    """
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Gemini API Key is missing from the environment variables.")
        
    try:
        # Initialize the modern client
        client = genai.Client(api_key=GEMINI_API_KEY)
        
        # Combine instructions to force language localization while keeping prompt intact
        formatted_prompt = f"Please reply completely in {request.language} unless using technical English terms. User Issue: {request.message}"
        
        # Generate content with system instruction using the new SDK syntax
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=formatted_prompt,
            config=genai.types.GenerateContentConfig(
                system_instruction=SYSTEM_INSTRUCTION,
            )
        )
        
        return {
            "reply": response.text,
            "detected_language": request.language
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
