from fastapi import FastAPI, HTTPException
from contextlib import asynccontextmanager
from .redis_client import redis_client
from .scheduler import start_scheduler

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Iniciar el scheduler al arrancar la aplicación
    start_scheduler()
    yield
    # Limpieza si es necesaria al cerrar

app = FastAPI(
    title="Instagram Feed Cache API",
    description="Microservicio para cachear el feed de Instagram en Redis.",
    lifespan=lifespan
)

@app.get("/api/feed")
async def get_feed():
    """Obtiene el feed desde Redis. No consulta la API de Instagram."""
    feed = redis_client.get_feed()
    
    if feed is None:
        raise HTTPException(
            status_code=404, 
            detail="Feed no encontrado en la caché. Espere a la próxima actualización del Worker."
        )
    
    return feed

@app.get("/health")
async def health_check():
    return {"status": "ok"}
