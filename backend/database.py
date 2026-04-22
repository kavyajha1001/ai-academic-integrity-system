from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

# Use MongoDB Atlas cluster URL from env, fallback to local MongoDB
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "ai_academic_integrity")

client = MongoClient(MONGO_URL)
db = client[DB_NAME]

users_collection = db["users"]


