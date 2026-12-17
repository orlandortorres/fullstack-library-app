# Biblioteca: full stack library app

My final project for COMP 2053, Integrated Web Development (Full Stack), at Inter American University of Puerto Rico.

A small library system with an **Angular** front end, a **Node.js and Express REST API**, and **two databases working together**: MySQL for books, members and loans, and MongoDB for reader reviews and an activity log. The interface is in Spanish.

| Book list | Book page with reviews | Edit form |
|---|---|---|
| ![Book list](screenshots/1-book-list.jpg) | ![Book page](screenshots/2-book-detail-reviews.jpg) | ![Edit form](screenshots/3-edit-form.jpg) |

## What it does

- Browse, add, edit and delete books (MySQL).
- Read and post reviews for each book (MongoDB). A review is only accepted if its book exists in MySQL.
- Every add, edit and delete is written to an activity log in MongoDB, shown on its own page.
- Deleting a book also deletes its reviews, so the two databases stay consistent.
- Read only views of members and loans, including a JOIN across tables.

## Stack

| Layer | Technology | Folder |
|---|---|---|
| Front end | Angular 22 (standalone components, HttpClient, Router) | `biblioteca-frontend` |
| Back end | Node.js, Express 5, mysql2, MongoDB driver | `biblioteca-backend` |
| Relational data | MySQL: `socios`, `libros`, `prestamos` | `database/biblioteca_mysql.sql` |
| Document data | MongoDB: `resenas`, `bitacora` | `database/biblioteca_mongo.js` |

## API

| Method | Path | Database |
|---|---|---|
| GET | /api/libros | MySQL |
| GET | /api/libros/:id | MySQL |
| POST | /api/libros | MySQL, logged in MongoDB |
| PUT | /api/libros/:id | MySQL, logged in MongoDB |
| DELETE | /api/libros/:id | MySQL, plus its reviews and a log entry in MongoDB |
| GET | /api/resenas?libro_id=1 | MongoDB |
| POST | /api/resenas | MongoDB, checks the book in MySQL |
| DELETE | /api/resenas/:id | MongoDB, logged |
| GET | /api/socios | MySQL |
| GET | /api/prestamos | MySQL (JOIN) |
| GET | /api/bitacora | MongoDB |

## Run it locally

Needs Node.js, MySQL and MongoDB running on this machine.

1. **MySQL:** run `database/biblioteca_mysql.sql` (for example in MySQL Workbench).
2. **MongoDB:** run `database/biblioteca_mongo.js` in `mongosh`.
3. **API:**
   ```
   cd biblioteca-backend
   npm install
   $env:MYSQL_PASSWORD = "your_mysql_password"   (macOS/Linux: export MYSQL_PASSWORD=...)
   npm start
   ```
   Check http://localhost:3000/api/libros
4. **Front end:**
   ```
   cd biblioteca-frontend
   npm install
   npm start
   ```
   Open http://localhost:4200

The sample data uses made up names.
