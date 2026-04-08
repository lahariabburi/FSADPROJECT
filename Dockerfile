# Stage 1: Build frontend
FROM node:18 AS frontend
WORKDIR /app
COPY frontend_project/package*.json ./
RUN npm install
COPY frontend_project/ .
RUN npm run build

# Stage 2: Build backend
FROM eclipse-temurin:17-jdk AS backend
WORKDIR /app
COPY backend/target/backend.jar ./app.jar

# Copy frontend build into backend
COPY --from=frontend /app/build ./static

EXPOSE 8080
CMD ["java", "-jar", "app.jar"]