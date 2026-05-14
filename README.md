# Backend Adoptions API
Proyecto backend desarrollado con Node.js, Express, MongoDB, Docker y Jest.

# Tecnologias
- Node.js
- Express
- MongoDB Atlas
- Docker
- Swagger
- Jest
- Supertest

# Instalación
npm install

# Variables entorno
PORT=8080
MONGO_URI=mongodb+srv://<usuario>:<contraseña>@cluster0.qodws67.mongodb.net/?appName=Cluster0

# Ejecutar Proyecto
npm run dev

# Ejecutar Tests
npm test

# Docker build
docker build -t backend-adoptions .

# Docker Run
docker run --env-file .env -p 8080:8080 backend-adoptions

# Swagger
http://localhost:8080/apidocs

# DockerHub URL
https://hub.docker.com/r/agusconda2/backend-adoptions