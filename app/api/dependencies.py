from dataclasses import dataclass

from fastapi import Query


@dataclass
class PaginationParams:
    page: int = Query(1, ge=1, description="Page number")
    size: int = Query(10, ge=1, le=100, description="Page size")

    @property
    def offset(self) -> int:
        return (self.page - 1) * self.size

    @property
    def limit(self) -> int:
        return self.size


async def get_pagination(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
) -> PaginationParams:
    return PaginationParams(page=page, size=size)
