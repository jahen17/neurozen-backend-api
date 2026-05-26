# NeuroZen Backend API

REST API for **NeuroZen**, an academic psychological appointment management platform.

This project was developed as part of my software engineering portfolio to practice backend development, REST API design, PostgreSQL database integration, and project documentation.

---

## Project Overview

NeuroZen Backend API allows the management of:

- Patients
- Psychologists
- Psychological appointments
- Appointment status tracking

The API connects to a PostgreSQL database and provides CRUD operations through organized routes and controllers.

---

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- JavaScript
- Git & GitHub
- Thunder Client / Postman for API testing

---

## Features

- REST API structure
- CRUD for patients
- CRUD for psychologists
- CRUD for appointments
- PostgreSQL connection using `pg`
- Environment variables with `dotenv`
- Organized folder structure
- SQL scripts for database schema and seed data
- Endpoint documentation

---

## Project Structure

```txt
neurozen-backend-api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── appointment.controller.js
│   │   ├── patient.controller.js
│   │   └── psychologist.controller.js
│   │
│   ├── routes/
│   │   ├── appointment.routes.js
│   │   ├── patient.routes.js
│   │   └── psychologist.routes.js
│   │
│   ├── app.js
│   └── server.js
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── docs/
│   └── endpoints.md
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Database Model

The project uses three main tables:

- `patients`
- `psychologists`
- `appointments`

The `appointments` table is related to both patients and psychologists using foreign keys.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/jahen17/neurozen-backend-api.git
```

Enter the project folder:

```bash
cd neurozen-backend-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file based on `.env.example`:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=neurozen_db
DB_USER=postgres
DB_PASSWORD=your_password
```

---

## Database Setup

Create the database in PostgreSQL:

```sql
CREATE DATABASE neurozen_db;
```

Run the scripts located in the `database` folder:

```txt
database/schema.sql
database/seed.sql
```

First run `schema.sql`, then run `seed.sql`.

---

## Run the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run on:

```txt
http://localhost:3000
```

---

## Main Endpoints

### Patients

```http
GET /api/patients
GET /api/patients/:id
POST /api/patients
PUT /api/patients/:id
DELETE /api/patients/:id
```

### Psychologists

```http
GET /api/psychologists
GET /api/psychologists/:id
POST /api/psychologists
PUT /api/psychologists/:id
DELETE /api/psychologists/:id
```

### Appointments

```http
GET /api/appointments
GET /api/appointments/:id
POST /api/appointments
PUT /api/appointments/:id
PATCH /api/appointments/:id/status
DELETE /api/appointments/:id
```

More details are available in:

```txt
docs/endpoints.md
```

---

## Example Response

```json
[
  {
    "id": 1,
    "patient_name": "Carlos Ramirez",
    "psychologist_name": "Ana Lopez",
    "specialty": "Anxiety and stress",
    "appointment_date": "2026-06-10T15:00:00.000Z",
    "status": "confirmed",
    "notes": "First patient session."
  }
]
```

---

## Learning Goals

Through this project, I practiced:

- Backend project organization
- REST API development
- PostgreSQL database connection
- SQL table relationships
- CRUD operations
- API testing with Thunder Client
- Technical documentation

---

## Author

**Henry Jaredt Montes Ramos**  
Software Engineering Student  
Lima, Peru

LinkedIn: [Henry Jaredt Montes Ramos](https://www.linkedin.com/in/henry-jaredt-montes-ramos-33835327a)

---

## Status

Project completed as a first version for portfolio purposes. Future improvements may include authentication, Swagger documentation, validation middleware, and deployment.