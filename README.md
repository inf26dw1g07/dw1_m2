# Specialty Coffee Shops API

REST API project developed for **Web Development I** (2026/2027) at **University of Maia (UMAIA)**.  
**Group:** `inf26dw1g07` — Teodora Vasilache (`A051598`)


## Description

A RESTful Web Service designed with **OpenAPI 3.0** (Design-first approach) to manage specialty coffee shops, the cities where they are located, registered users, and customer reviews. It supports full CRUD operations (`GET`, `POST`, `PUT`, `DELETE`), HTTP query filters, and runs in a multi-container Docker environment (Node.js + MySQL).


## Links

- **GitHub Repository:** https://github.com/inf26dw1g07/dw1_m2
- **DockerHub (Node.js):** https://hub.docker.com/r/inf26dw1g07/nodejs
- **DockerHub (MySQL):** https://hub.docker.com/r/inf26dw1g07/mysql



## Repository Structure

- `express-server/` — Node.js API source code and `Dockerfile`
- `express-server/api/openapi.yaml` — OpenAPI 3.0 specification file
- `db/` — Database schema, initial data (40 rows per table), and `Dockerfile`
- `docker-compose.yml` — Multi-container configuration (Node.js + MySQL)
- `Specialty_Coffee_Shops.postman_collection.json` — Postman collection for testing all endpoints
- `screenshots/` — Screenshots of Docker, Swagger UI, and Postman tests
- `README.md` / `README.pdf` — Project documentation and report



## Technologies Used

- **API & Documentation:** OpenAPI 3.0, Swagger UI
- **Backend:** Node.js, Express.js
- **Database:** MySQL 8.0
- **Containers:** Docker, Docker Compose
- **Testing:** Postman

## Database Architecture

The MySQL database consists of **4 tables**, each populated with **40 initial records**:

- **`cities`** (`id`, `name`, `country`) — Stores cities where coffee shops are located.
- **`cafes`** (`id`, `name`, `address`, `laptop_friendly`, `serves_food`, `city_id`) — Stores specialty coffee shops.
- **`users`** (`id`, `username`, `email`, `created_at`) — Stores registered users.
- **`reviews`** (`id`, `user_id`, `cafe_id`, `rating`, `comment`, `review_date`) — Stores user reviews for coffee shops.


### Relationships
- **1:N Relationship (`Cities` → `Cafes`):** One city can have multiple coffee shops, while each coffee shop belongs to a single city (via `city_id`).
- **M:N Relationship (`Users` ↔ `Cafes`):** Users and coffee shops have a many-to-many relationship — a user can review multiple coffee shops, and a coffee shop can receive reviews from multiple users. In MySQL, this relationship is implemented using `reviews` as an intermediate table linking `user_id` and `cafe_id` (along with the review details). In the REST API, this relationship between users and coffee shops is exposed via `GET /cafes?user_id={id}` and `GET /users?cafe_id={id}`.


## API Endpoints & Filters

All endpoints return JSON responses and are documented in OpenAPI 3.0 (`express-server/api/openapi.yaml`). Interactive documentation is available at `http://localhost:8080/api-docs`.

| Resource | Endpoints | Supported Methods | Query Filters (`GET`) |
| :--- | :--- | :--- | :--- |
| **Cities** | `/cities`, `/cities/{id}` | `GET`, `POST`, `PUT`, `DELETE` | — |
| **Cafes** | `/cafes`, `/cafes/{id}` | `GET`, `POST`, `PUT`, `DELETE` | `city_id`, `laptop_friendly`, `serves_food`, `user_id` |
| **Users** | `/users`, `/users/{id}` | `GET`, `POST`, `PUT`, `DELETE` | `cafe_id` |
| **Reviews** | `/reviews`, `/reviews/{id}` | `GET`, `POST`, `PUT`, `DELETE` | `rating`, `cafe_id` |

## How to Run

1. Make sure **Docker Desktop** is running.
2. Open a terminal in the project root folder and start the containers:
   ```bash
   docker compose up -d
   ```
3. Access and test the services:
   - **API Base URL:** `http://localhost:8080`
   - **Swagger UI:** `http://localhost:8080/api-docs`
   - **Postman:** Import `Specialty_Coffee_Shops.postman_collection.json` into Postman to test all CRUD endpoints and query filters.
   - **MySQL Workbench:** Connect to `localhost:3306` (`Database: coffee_shops_db`, `User: root`, `Password: 12345678`).
4. To stop the containers:
   ```bash
   docker compose down
   ```


## Gallery

| Docker Containers Running | Swagger UI (OpenAPI 3.0) |
| :---: | :---: |
| ![Docker Containers](screenshots/docker-containers.png) | ![Swagger UI](screenshots/swagger-ui.png) |

| Postman — `GET /cities` | Postman — `GET /cafes?user_id=1` (M:N Filter) |
| :---: | :---: |
| ![GET Cities](screenshots/postman-get-cities.png) | ![Filter Cafes](screenshots/postman-filter-cafes.png) |

| Postman — `POST /cities` |
| :---: |
| ![POST City](screenshots/postman-post-city.png) |

## Use of Artificial Intelligence Tools

AI tools were used as a learning and productivity aid during the development of this project:

- **Main Prompts & Instructions Given:**
  - Clarifying theoretical concepts regarding RESTful API design, `1:N` and `M:N` relational database modeling, and Docker Compose container orchestration.
  - Generating realistic sample data (`SQL INSERT` statements with 40 records per table) to populate the MySQL database with cities, coffee shops, users, and reviews.
  - Troubleshooting minor syntax and configuration issues encountered during development.
  - Structuring and refining the project documentation (`README.md`).

- **Contribution & Verification:**
  AI tools helped speed up repetitive tasks and provided clear explanations for backend architecture concepts. All database schemas, API endpoints, Docker configurations, and tests in Swagger UI and Postman were implemented, reviewed, and verified manually.