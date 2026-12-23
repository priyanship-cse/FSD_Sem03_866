const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Priyanshi", branch: "CSE" },
    { id: 2, name: "Prashant", branch: "ssc" }
];

// GET request
app.get('/', (req, res) => {
    res.send("Server is running");
});

// POST request
app.post('/students', (req, res) => {
    const newStudent = req.body;

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// Start server
app.listen(3005, () => {
    console.log("Server running at port 3005");
});