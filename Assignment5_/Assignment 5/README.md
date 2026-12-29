# Student Records REST API with MongoDB

A CRUD REST API built with Node.js, Express, MongoDB, and Mongoose.

## Requirements
- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection URI

## Setup
1. Extract this project ZIP.
2. Open the `Assignment5` folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root by copying `.env.example`.
5. Set `MONGO_URI` in `.env` to your local MongoDB URI or MongoDB Atlas URI.

Example local configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
```

## Run

Development:

```bash
npm run dev
```

Normal:

```bash
npm start
```

The API runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Create a student (201 Created) |
| GET | `/students` | Get all students |
| GET | `/students?minAge=20` | Get students aged 20 or above |
| GET | `/students/:id` | Get a student by MongoDB ID |
| PUT | `/students/:id` | Update a student's details |
| DELETE | `/students/:id` | Delete a student |

## Example: Create Student

Send a POST request to `http://localhost:5000/students` with Body > raw > JSON:

```json
{
  "name": "Priyanshi Panwar",
  "email": "priyanshi@example.com",
  "age": 21,
  "course": "B.Tech CSE"
}
```

## Example: Update Student

Send a PUT request to `http://localhost:5000/students/PASTE_STUDENT_ID`:

```json
{
  "age": 22,
  "course": "Computer Science"
}
```

## Validation and Error Handling
- Name, email, age, and course are required.
- Email must be unique.
- Age must be at least 18.
- Invalid MongoDB ObjectIds return HTTP 400.
- Missing students return HTTP 404.
- Duplicate email returns HTTP 400.

## Notes
- `.env` is intentionally excluded from Git. Never commit database credentials.
- The database is persistent; records remain after restarting the server.
