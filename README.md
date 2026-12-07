# Task Management System

Web application for tracking tasks in a software development team: projects, project members and roles, tasks with statuses and priorities, comments, change history and notifications.

Developed for the *Advanced Software Technologies* course and later used as the monolithic baseline in the master's thesis *Analysis of the Impact of Dapr Technology on the Quality Attributes of Microservice Architecture in a Kubernetes Environment* (FON, University of Belgrade). The microservice variants are in [task-management-system-microservices](https://github.com/boza97/task-management-system-microservices).

![Class Diagram](doc/images/task-managment-uml-class.drawio.png)

## Technologies

- **Backend:** Java 21, Spring Boot 4, Spring Data JPA, Spring Security with JWT, PostgreSQL 16, Liquibase, OpenAPI
- **Frontend:** Angular 21, NgRx, Bootstrap 5, RxJS
- **Testing:** JUnit 5, Mockito, Testcontainers, Vitest

## Running locally

Requirements: JDK 21, Node.js, Docker.

```bash
# database
docker compose up -d

# backend (http://localhost:8080, Swagger UI at /swagger-ui/index.html)
cd backend/task-management-system
./mvnw spring-boot:run -Dspring-boot.run.profiles=local

# frontend (http://localhost:4200)
cd frontend/task-managment-system
npm ci
npm start
```

Liquibase creates the schema and the initial data (roles, task statuses) when the backend starts.

## Tests

```bash
cd backend/task-management-system && ./mvnw verify    # requires Docker for Testcontainers
cd frontend/task-managment-system && npm test
```

## Kubernetes

`k8s/monolith.yaml` deploys the application and its PostgreSQL database to the `tms-mono` namespace. This setup was used for the thesis measurements. The image is expected in a local registry:

```bash
docker build -t localhost:5000/tms/monolith:latest backend/task-management-system
docker push localhost:5000/tms/monolith:latest
kubectl apply -f k8s/monolith.yaml
```

## Performance benchmark

`performance/` contains a benchmark of selected PostgreSQL queries with and without indexes. Start the database with `performance/docker-compose.yml`, run the backend once with the `performance` profile to create the schema, then run `python performance/run_benchmark.py`. Results are written to `performance/results/`.

## Use of AI tools

Claude (Anthropic) was used when writing the scripts in the `performance/` folder.

## License

Copyright © 2026 Božidar Mastilović
