# Incident Infrastructure

- Backend API → https://github.com/CruzNestor/incident-api.git
- Frontend → https://github.com/CruzNestor/incident-web.git

Este Repositorio contiene la infraestructura necesaria para ejecutar el sistema completo de gestión de incidencias.

Este proyecto orquesta todos los servicios mediante `Docker Compose.`

## Quick Start

Clonar y ejecutar el sistema completo:

```bash
git clone https://github.com/tuusuario/incident-infra
cd incident-infra
docker compose up --build
```

## Servicios
El entorno levanta los siguientes servicios:

| Servicios         | Descripción     | 
| :--------         | :-------        | 
| `incident-api`    | API REST para gestión de incidencias      | 
| `incident-web`    | Frontend del sistema                      |
| `sqlserver`       | Base de datos relacional                  | 
| `mongodb`         | Almacenamiento del historial de eventos   | 
| `service-catalog` | Servicio mock utilizado para simular un catálogo de servicios   | 

## Tecnologías

- Docker
- Docker Compose
- Myicrosoft SQL Server
- MongoDB
- ASP.NET Core
- React

## Arquitectura

```bash
Browser
   │
   ▼
incident-web
   │
   ▼
incident-api
   │        │
   ▼        ▼
SQL Server  MongoDB
   │
   ▼
Service Catalog (mock)
```

- `incident-web` consume la API.
- `incident-api` almacena incidencias en SQL Server.
- El historial de eventos se almacena en `MongoDB`.
- El Service Catalog es un servicio mock utilizado para obtener información de servicios.

## Requisitos
Antes de ejecutar el proyecto se debe tener instalado:

- Docker
- Docker Compose

## Cómo ejecutar el sistema
Clonar el repositorio:

```bash
git clone <repo-url>
cd incident-infra
```
Levantar todos los servicios:

```bash
docker compose up --build
```
Este comando construirá las imágenes y levantará todos los contenedores necesarios.

## Servicios disponibles
Una vez iniciado el sistema:

| Servicios              | URL       | 
| :--------              | :-------  | 
| `frontend`             | [http://localhost:3000](http://localhost:3000) | 
| `API`                  | [http://localhost:5000](http://localhost:5000) |
| `Service Catalog Mock` | [http://localhost:8081](http://localhost:8081) | 

## Puertos utilizados

| Servicio           | Host  | Container |
| :----------------- | :---  | :-------- |
| incident-web       | 3000  | 80        |
| incident-api       | 5000  | 8080      |
| sqlserver          | 1434  | 1433      |
| mongodb            | 27018 | 27017     |
| service-catalog    | 8081  | 8080      |

## Usuarios de Prueba

El sistema crea usuarios automáticamente mediante seed. Es necesario iniciar sesión, ya que, las rutas estan protegidas.

| Usuario           | Password     | 
| :--------         | :-------     | 
| `admin@email.com` | `Admin123!`  | 
| `user@email.com`  | `User123!`   |

## Flujo para probar el sistema
- Abrir el navegador en:
```bash
http://localhost:3000
```
- Iniciar sesión con un usuario de prueba.
- Visualizar la lista de incidencias.
- Abrir el historial de eventos para ver el timeline de las incidencias.

### Consumir API desde Postman

#### Inicio de sesión en API
Para iniciar sesión en Incident API cree un request de tipo `POST` y usamos la siguiente ruta:

```bash
http://localhost:5000/api/Auth/login
```

Para enviar un json seleccionamos `Body` -> `Raw` -> `JSON` ahora podemos ingresar algo como esto:

```bash
{
   "username": "admin@email.com",
   "password": "Admin123!"
}
```

Si la petición fue exitosa devolverá algo como esto:

```bash
{
   "id": "de9d09aa-7877-493a-a123-8e830418c299",
   "token": "access_token",
   "userName": "admin@email.com",
   "role": "ADMIN"
}
```
#### Consultar Incidencias
Creamos un nuevo request de tipo `GET`, nos dirigimos a la pestaña de `Authorization` y escogemos la ópcion `Bearer Token` e ingresamos el token obtenido al iniciar sesión, luego ingresamos la ruta:

```bash
http://localhost:5000/api/incident
```
Si la petición fue exitosa devolverá algo como esto:

```bash
{
   "page": 1,
   "pageSize": 1,
   "totalPages": 3,
   "totalItems": 3,
   "items": [
      {
         "id": "3b6e10fd-b9a4-4926-b7c3-d881852e8735",
         "title": "Notificaciones por correo tiene retraso",
         "description": "Los correos electronicos se acumulan por demasiado tiempo",
         "severity": "LOW",
         "status": "OPEN",
         "serviceId": "notification-service",
         "createdAt": "2026-03-15T22:58:18.4504068",
         "events": []
      }
   ]
}
```
Esta ruta soporta paginación y filtros opcionales por parámetros, que son:

- Page
- pageSize
- severity (LOW, MEDIUM, HIGH)
- status (OPEN, IN_PROGRESS, RESOLVED)
- serviceId (payments-service, notification-service, database-service)
- sort (DESC, ASC)

por ejemplo:

```bash
http://localhost:5000/api/incident?page=1&pageSize=10&severity=LOW&status=OPEN&serviceId=notification-service&sort=DESC
```

#### Consultar Incidencias por ID
Creamos un nuevo request de tipo `GET` e ingresamos el token en `Authorization` -> `Bearer Token` -> `Token`, esta ruta tiene el siguiente formato de `incident/{id}`, por lo que necesitamos conocer el `id`, podemos consultar todas las incidencias como en el paso anterior y obtener un `id`, luego podemos hacer esto:

```bash
http://localhost:5000/api/incident/3b6e10fd-b9a4-4926-b7c3-d881852e8735
```

Si la petición fue exitosa devolverá algo como esto:

```bash
{
   "id": "3b6e10fd-b9a4-4926-b7c3-d881852e8735",
   "title": "Notificaciones por correo tiene retraso",
   "description": "Los correos electronicos se acumulan por demasiado tiempo",
   "severity": "LOW",
   "status": "IN_PROGRESS",
   "serviceId": "notification-service",
   "createdAt": "2026-03-15T22:58:18.4504068",
   "events": [
      {
         "id": "69b7398a6a37f0d03d7fadef",
         "incidentId": "3b6e10fd-b9a4-4926-b7c3-d881852e8735",
         "type": "incident_created",
         "occurredAt": "2026-03-15T22:58:18.812Z",
         "payload": {
            "Title": "Notificaciones por correo tiene retraso",
            "Severity": "LOW",
            "Status": "OPEN"
         },
         "metadata": {
            "CorrelationId": "e1f5f6e6-7560-42e9-ad45-ecb7224fd1ed"
         }
      }
   ]
}
```

#### Crear Incidencia
Creamos un nuevo request de tipo `POST` e ingresamos el token en `Authorization` -> `Bearer Token` -> `Token`, luego ponemos esta ruta:

```bash
http://localhost:5000/api/incident
```

Para enviar un json seleccionamos `Body` -> `Raw` -> `JSON` ahora podemos ingresar algo como esto:

```bash
{
   "title": "Pago falla al confirmar",
   "description": "Error 500 intermitente",
   "severity": "HIGH",
   "serviceId": "payments-service"
}
```

Si la petición fue exitosa devolverá algo como esto:

```bash
{
   "id": "0aae69a2-1c60-4326-ec4d-08de83146502",
   "title": "Pago falla al confirmar",
   "description": "Error 500 intermitente",
   "severity": "HIGH",
   "status": "OPEN",
   "serviceId": "payments-service",
   "createdAt": "2026-03-16T04:27:55.179758",
   "events": []
}
```
#### Actualizar Estado
Creamos un nuevo request de tipo `PATCH` e ingresamos el token en `Authorization` -> `Bearer Token` -> `Token`, esta ruta tiene el siguiente formato de `incident/{id}/{status}`, por lo que necesitamos conocer el `id` de una incidencia y pasarle uno de los estados conocidos (OPEN, IN_PROGRESS, RESOLVED), por ejemplo:

```bash
http://localhost:5000/api/incident/3b6e10fd-b9a4-4926-b7c3-d881852e8735/IN_PROGRESS
```
Si la petición fue exitosa devolverá algo como esto:

```bash
{
   "id": "3b6e10fd-b9a4-4926-b7c3-d881852e8735",
   "title": "Notificaciones por correo tiene retraso",
   "description": "Los correos electronicos se acumulan por demasiado tiempo",
   "severity": "LOW",
   "status": "IN_PROGRESS",
   "serviceId": "notification-service",
   "createdAt": "2026-03-15T22:58:18.4504068",
   "events": []
}
```

#### Services Catalog
Para probar el servicio de catalog abre el postman cree una request tipo `GET` y utilice esta ruta:

```bash
http://localhost:8081/services/payments-service
```
Si la petición fue exitosa devolverá algo como esto:

```bash
{
   "ownerEmail": "payments@company.com",
   "tier": "gold"
}
```
