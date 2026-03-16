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

## Puertos utilizados

| Servicio           | Puertos  | 
| :--------          | :------- | 
| `incident-web`     | 3000     |
| `incident-api`     | 5000     | 
| `sqlserver`        | 1433     | 
| `mongodb`          | 27017    | 
| `service-catalog`  | 8081     | 