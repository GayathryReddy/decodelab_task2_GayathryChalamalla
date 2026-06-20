# Internship API - Task 2

## Project Overview

This project is a simple **Internship Management API** built using **Node.js and Express.js**.
It provides REST API endpoints to manage internship data.

## Features

* Get all internships
* Get internship by ID
* Add a new internship

## Technologies Used

* Node.js
* Express.js
* Postman for API testing

## API Endpoints

### Get all internships

GET /internships

### Get internship by ID

GET /internships/:id

### Add internship

POST /internships

## Sample Internship Data

```json id="o7l7rj"
{
  "id": 1,
  "title": "Frontend Developer",
  "location": "Remote"
}
```

## How to Run the Project

1. Open the project folder in VS Code
2. Run `npm install`
3. Start the server using:

   ```bash id="0nnq1f"
   node server.js
   ```
4. Open Postman or browser and test:

   * `http://localhost:3000/internships`

## Learning Outcome

Through this project, I learned:

* how to create an Express server
* how to build API routes
* how to send JSON responses
* how to test APIs using Postman
