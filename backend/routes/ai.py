from fastapi import APIRouter, Depends, Body
import google.generativeai as genai
from backend.auth_dependency import require_role
from dotenv import load_dotenv
import os

load_dotenv()

router = APIRouter(prefix="/ai", tags=["AI"])

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-pro")


@router.post("/summarize")
def summarize(text: str = Body(..., embed=True),
              user=Depends(require_role("student"))):

    prompt = f"""
    You are an academic assistant.
    Summarize the following material clearly in bullet points
    and highlight key concepts:

    {text}
    """

    response = model.generate_content(prompt)

    return {"summary": response.text}


@router.post("/plagiarism")
def check_plagiarism(original: str,
                     submission: str,
                     user=Depends(require_role("teacher"))):

    prompt = f"""
    Compare the two texts and:
    1. Estimate plagiarism percentage.
    2. Mention if paraphrased or directly copied.
    3. Provide short reasoning.

    Original:
    {original}

    Submission:
    {submission}
    """

    response = model.generate_content(prompt)

    return {"analysis": response.text}