from apscheduler.schedulers.background import BackgroundScheduler
from .instagram_client import instagram_client
from .redis_client import redis_client
from .config import Config

def update_instagram_feed():
    """Tarea programada para actualizar el feed en Redis."""
    print("Iniciando actualización del feed de Instagram...")
    feed_data = instagram_client.fetch_feed()
    
    if feed_data:
        redis_client.set_feed(feed_data)
        print("Feed de Instagram actualizado exitosamente en Redis.")
    else:
        print("No se pudo actualizar el feed de Instagram.")

def start_scheduler():
    """Inicia el scheduler de fondo."""
    scheduler = BackgroundScheduler()
    scheduler.add_job(
        update_instagram_feed,
        'interval',
        seconds=Config.UPDATE_INTERVAL,
        id='instagram_feed_job'
    )
    scheduler.start()
    print(f"Scheduler iniciado. El feed se actualizará cada {Config.UPDATE_INTERVAL} segundos.")
    
    # Ejecutar una vez al inicio
    update_instagram_feed()
