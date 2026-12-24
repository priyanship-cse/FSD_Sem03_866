const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// MongoDB Connection
mongoose.connect(
    process.env.MONGO_URI || 'mongodb://mongo:27017/studentDB'
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model('Student', studentSchema);

// Home Route
app.get('/', (req, res) => {
    res.send("Node.js + MongoDB Docker Application");
});

// Add Student
app.post('/students', async (req, res) => {
    const student = await Student.create(req.body);
    res.json(student);
});

// Get Students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});