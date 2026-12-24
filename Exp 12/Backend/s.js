const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    course: String,
    age: Number
});

const Student = mongoose.model('Student', studentSchema);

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

// Update Student
app.put('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(student);
});

// Delete Student
app.delete('/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted Successfully" });
});

// Serve React Frontend
app.use(express.static(
    path.join(__dirname, '../frontend/dist')
));

app.get('*', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../frontend/dist/index.html')
    );
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});