# 🎮 Game Management System (Backend)

This project is a backend service built with Node.js, Prisma ORM, and PostgreSQL.
It demonstrates clean data modeling, business logic implementation, and full containerization using Docker.

---

## 🚀 Features

* Data modeling using Prisma ORM
* PostgreSQL relational database
* Business logic for managing game participation
* Automatic database migrations
* Fully containerized environment (Docker & Docker Compose)

---

## 🧱 Architecture Overview

The system consists of three main entities:

* **User** – represents a system user
* **Game** – represents a game session
* **GameParticipant** – a join table that connects users to games and stores:

  * Role (Player/Admin)
  * Score

### Relationships

* A user can join multiple games
* A game can have multiple users
* Managed via a many-to-many relationship using `GameParticipant`

---

## 🧠 Business Logic

### `joinGame(userId, gameId)`

* Ensures the game exists
* Ensures the game status is `Waiting`
* Prevents duplicate participation
* Adds the user as a `Player`

### `startGame(gameId)`

* Ensures the game exists
* Ensures the game is in `Waiting` status
* Ensures at least one participant exists
* Updates game status to `Live`

---

## ⚙️ Tech Stack

* Node.js
* Prisma ORM
* PostgreSQL
* Docker & Docker Compose

---

## 🐳 Running the Project

### Prerequisites

* Docker installed

---

### ▶️ Run the system

```bash
docker-compose up --build
```

---

### ✅ Expected Output

```bash
Success: User joined game
Game started!
```

---

## 🔄 What happens when you run it?

1. PostgreSQL container starts
2. Prisma applies migrations automatically
3. A test user and game are created
4. The user joins the game
5. The game starts
6. Results are printed to the console

---

## 📁 Project Structure

```
.
├── prisma/
│   └── schema.prisma
├── game.service.js
├── main.js
├── Dockerfile
├── docker-compose.yml
└── package.json
```

---

## 💡 Notes

* The application is designed as a one-time execution script (not a running server)
* The container exits after completing execution successfully
* Exit code `0` indicates success

---

## 🧪 How to verify

Run:

```bash
docker-compose up --build
```

If you see:

```
Success: User joined game
Game started!
```

✅ The system is working correctly

---

## 👨‍💻 Author

Developed as part of a backend assessment task demonstrating:

* Clean architecture
* ORM usage
* Business logic design
* Containerized environments
