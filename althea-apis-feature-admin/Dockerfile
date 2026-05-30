# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# Build — contexte Docker = racine du repo (contient admin-service + shared-models)
#
# Render (recommandé) :
#   Root Directory          → (vide)
#   Dockerfile Path         → admin-service/Dockerfile
#   Docker Build Context    → .
#
# Si Root Directory = admin-service :
#   Dockerfile Path         → Dockerfile
#   Docker Build Context    → ..
# ---------------------------------------------------------------------------

FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /app

# Dépendance locale : shared-models
COPY shared-models/pom.xml shared-models/pom.xml
COPY shared-models/src shared-models/src
RUN mvn -f shared-models/pom.xml install -DskipTests

# Application admin-service
COPY admin-service/pom.xml admin-service/pom.xml
COPY admin-service/src admin-service/src
RUN mvn -f admin-service/pom.xml package -DskipTests

# ---------------------------------------------------------------------------
# Runtime
# ---------------------------------------------------------------------------

FROM eclipse-temurin:21-jre-jammy AS runtime

WORKDIR /app

RUN groupadd --system spring && useradd --system --gid spring spring
USER spring:spring

COPY --from=build /app/admin-service/target/Admin-Service-*.jar app.jar

ENV JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0"

# Render injecte PORT ; Spring Boot lit ${PORT} dans application.properties
EXPOSE 8083

ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
