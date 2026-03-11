from motor.motor_asyncio import AsyncIOMotorClient
from redis import Redis
from app.core.config import config

mongo_client = AsyncIOMotorClient(config.MONGO_URI)
db = mongo_client["ArogyAI"]

redis_client = Redis(
    host=config.REDIS_HOST, port=config.REDIS_PORT, decode_responses=True
)