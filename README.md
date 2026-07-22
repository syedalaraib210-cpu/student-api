# Student Management API

A RESTful Student Management API built with Node.js, Express.js, MongoDB, and Mongoose following the MVC (Model-View-Controller) architecture.

## Features

- Create a new student
- Get all students
- Get a student by ID
- Update student details
- Delete a student
- MongoDB database integration
- RESTful API design
- MVC architecture

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman (API Testing)

## Project Structure

```
student-api/
│
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── app.js
├── server.js
├── package.json
└── README.md
```

## Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/student-api.git
```

2. Navigate to the project folder

```bash
cd student-api
```

3. Install dependencies

```bash
npm install
```

4. Start MongoDB

5. Run the server

```bash
npm start
```

or

```bash
node server.js
```

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /students | Get all students |
| GET | /students/:id | Get a student by ID |
| POST | /students | Create a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Author

Built as part of my Backend Development learning journey using Node.js and Express.js.