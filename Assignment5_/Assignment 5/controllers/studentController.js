const Student = require('../models/Student');
const mongoose = require('mongoose');

// POST /students - Create a student
exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);
        return res.status(201).json({
            message: 'Student created successfully',
            student
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        return res.status(400).json({ message: error.message });
    }
};

// GET /students - Get all students, optionally filter by minimum age
exports.getStudents = async (req, res) => {
    try {
        const filter = {};

        if (req.query.minAge !== undefined) {
            const minAge = Number(req.query.minAge);
            if (!Number.isFinite(minAge)) {
                return res.status(400).json({ message: 'minAge must be a valid number' });
            }
            filter.age = { $gte: minAge };
        }

        const students = await Student.find(filter);
        return res.status(200).json({
            count: students.length,
            students
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// GET /students/:id - Get one student
exports.getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: 'Invalid Student ID' });
        }

        const student = await Student.findById(id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        return res.status(200).json(student);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// PUT /students/:id - Update a student
exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: 'Invalid Student ID' });
        }

        const student = await Student.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        return res.status(200).json({
            message: 'Student updated successfully',
            student
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        return res.status(400).json({ message: error.message });
    }
};

// DELETE /students/:id - Delete a student
exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: 'Invalid Student ID' });
        }

        const student = await Student.findByIdAndDelete(id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        return res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
