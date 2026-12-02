# Student CRUD API Snippets

This repository contains only the API code snippets (not a full project) for performing CRUD operations on a `student` table using Node.js, Express and MySQL.

## What is included
- GET API: fetch all students
- POST API: add a student (2 methods)
- PUT API: update a student by ID
- DELETE API: delete a student by ID

## Note
This is not a complete project. Express setup, MySQL connection (`conn`) and `app.listen()` are not included. Add the following in your own project before using these snippets:

const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const conn = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "your_database_name",
});

## Table Structure

CREATE TABLE student (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  contact VARCHAR(20)
);

## API Endpoints

| Method | Endpoint      | Description           |
|--------|---------------|-----------------------|
| GET    | /             | Get all students      |
| POST   | /             | Add a new student     |
| POST   | /add          | Add a student (SET ?) |
| PUT    | /:student_id  | Update a student      |
| DELETE | /:student_id  | Delete a student      |

## Sample Request Body (POST / PUT)

{
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "contact": "9876543210"
}
