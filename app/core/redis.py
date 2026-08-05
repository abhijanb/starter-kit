from collections.abc import AsyncGenerator
from functools import lru_cache

from redis.asyncio import Redis

from app.core.config import get_settings


@lru_cache
def get_redis_client() -> Redis:
    settings = get_settings()
    return Redis.from_url(
        settings.REDIS_URL,
        decode_responses=True,
    )


async def get_redis() -> AsyncGenerator[Redis, None]:
    client = get_redis_client()
    try:
        yield client
    finally:
        pass


async def close_redis() -> None:
    client = get_redis_client()
    await client.aclose()
