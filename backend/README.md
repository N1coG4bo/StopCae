# Microservicio Backend para el Feed de Instagram

Este microservicio en Python, construido con FastAPI, actúa como un "Worker" y una API de solo lectura para gestionar el feed de Instagram. Su objetivo principal es consultar la Instagram Graph API, almacenar los datos en una caché Redis y servir estos datos a través de un endpoint público.

## Arquitectura

El microservicio se compone de los siguientes módulos principales:

*   **`main.py`**: Archivo principal de la aplicación FastAPI. Define los endpoints de la API y orquesta la interacción entre los demás componentes.
*   **`scheduler.py`**: Contiene la lógica para programar tareas periódicas. En este caso, se encargará de la tarea de actualización del feed de Instagram.
*   **`instagram_client.py`**: Módulo responsable de interactuar con la Instagram Graph API. Maneja las peticiones HTTP GET para obtener el feed del usuario.
*   **`redis_client.py`**: Proporciona una interfaz para interactuar con la base de datos Redis. Se encarga de guardar y leer el feed de Instagram de la caché.
*   **`config.py`**: Gestiona la configuración de la aplicación, incluyendo la carga de variables de entorno para credenciales sensibles como el token de acceso de Instagram.

## Flujo de Trabajo

1.  **Inicialización**: Al iniciar el microservicio, se configura el scheduler y se inicializan los clientes de Instagram y Redis.
2.  **Tarea Programada (Worker)**:
    *   Cada 5 minutos, el `scheduler` ejecuta una tarea definida en `scheduler.py`.
    *   Esta tarea invoca al `instagram_client.py` para realizar una petición HTTP GET a la Instagram Graph API.
    *   La respuesta JSON obtenida del feed de Instagram es procesada y luego enviada al `redis_client.py`.
    *   El `redis_client.py` almacena este JSON en Redis bajo la llave `ig_barber_feed` con un TTL (Time To Live) de 10 minutos.
3.  **Endpoint Público (API de Solo Lectura)**:
    *   Cuando se realiza una petición GET al endpoint `/api/feed` (definido en `main.py`),
    *   El `main.py` invoca al `redis_client.py` para leer el valor asociado a la llave `ig_barber_feed`.
    *   El JSON recuperado de Redis es devuelto directamente como respuesta al cliente. En ningún momento se consulta la Instagram Graph API para esta operación.

## Manejo Seguro del Token de Acceso de Instagram

El token de acceso de Instagram se manejará de forma segura utilizando variables de entorno. Se recomienda:

*   Definir la variable de entorno `INSTAGRAM_ACCESS_TOKEN` en el entorno de ejecución del microservicio.
*   El archivo `config.py` será el encargado de cargar esta variable de entorno de manera segura.
*   Nunca se debe codificar el token directamente en el código fuente ni incluirlo en el control de versiones.

## Dependencias

Las dependencias del proyecto se gestionarán a través de `requirements.txt` e incluirán:

*   `fastapi`
*   `uvicorn` (servidor ASGI)
*   `redis` (cliente de Redis)
*   `requests` (para peticiones HTTP a Instagram)
*   `python-dotenv` (para cargar variables de entorno)
*   `apscheduler` (para el scheduler de tareas)
