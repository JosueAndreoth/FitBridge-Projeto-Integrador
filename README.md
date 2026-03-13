# FitBridge — Sistema de Gestão para Personal Trainers

Plataforma web fullstack para gestão e acompanhamento entre personal trainers e alunos.

## Tecnologias

- **Backend:** Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA, Flyway, MapStruct, Lombok, Springdoc OpenAPI
- **Frontend:** Angular 17+, Angular Material, Chart.js, Reactive Forms
- **Banco de dados:** PostgreSQL 15
- **Infraestrutura:** Docker, Docker Compose, Nginx

## Pré-requisitos

- Docker
- Docker Compose

## Como executar

```bash
docker-compose up --build
```

## URLs de acesso

| Serviço       | URL                                      |
|---------------|------------------------------------------|
| Frontend      | http://localhost:4200                    |
| Backend API   | http://localhost:8080/api                |
| Swagger UI    | http://localhost:8080/swagger-ui.html    |

## Credenciais de teste

| Perfil   | Email                      | Senha      |
|----------|----------------------------|------------|
| Personal | personal@fitbridge.com     | personal123|
| Aluno    | aluno1@fitbridge.com       | aluno123   |
| Aluno    | aluno2@fitbridge.com       | aluno123   |

## Estrutura de pastas

```
FitBridge/
├── docker-compose.yml
├── .env
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/br/com/FitBridge/
│           │   ├── config/
│           │   ├── controller/
│           │   ├── service/
│           │   ├── repository/
│           │   ├── entity/
│           │   ├── dto/
│           │   ├── mapper/
│           │   ├── enums/
│           │   ├── exception/
│           │   └── security/
│           └── resources/
│               ├── application.properties
│               └── db/migration/
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    ├── package.json
    └── src/
        └── app/
            ├── core/
            ├── shared/
            ├── features/
            │   ├── auth/
            │   ├── personal/
            │   └── aluno/
            └── models/
```
