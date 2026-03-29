import os
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()  # loads from .env if present
llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0,
    api_key=os.getenv("GROQ_API_KEY")  # explicitly pass the key
)

def get_ai_response(message):
    response = llm.invoke(message)
    return response.content
