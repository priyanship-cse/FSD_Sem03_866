import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API = '/students';

function App() {
    const [students, setStudents] = useState([]);

    const [form, setForm] = useState({
        name: '',
        email: '',
        course: '',
        age: ''
    });

    const [editId, setEditId] = useState(null);

    // Fetch Students
    const getStudents = async () => {
        const res = await axios.get(API);
        setStudents(res.data);
    };

    useEffect(() => {
        getStudents();
    }, []);

    // Handle Input
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add or Update Student
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editId) {
            await axios.put(`${API}/${editId}`, form);
            setEditId(null);
        } else {
            await axios.post(API, form);
        }

        setForm({
            name: '',
            email: '',
            course: '',
            age: ''
        });

        getStudents();
    };

    // Edit Student
    const editStudent = (student) => {
        setForm({
            name: student.name,
            email: student.email,
            course: student.course,
            age: student.age
        });

        setEditId(student._id);
    };

    // Delete Student
    const deleteStudent = async (id) => {
        await axios.delete(`${API}/${id}`);
        getStudents();
    };

    return (
        <div className="container">

            <h1>Student Management System</h1>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Student Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    name="course"
                    placeholder="Course"
                    value={form.course}
                    onChange={handleChange}
                    required
                />

                <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId ? 'Update Student' : 'Add Student'}
                </button>

            </form>

            <h2>Student Records</h2>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Age</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map(student => (
                        <tr key={student._id}>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td>{student.age}</td>

                            <td>
                                <button onClick={() =>
                                    editStudent(student)}>
                                    Edit
                                </button>

                                <button onClick={() =>
                                    deleteStudent(student._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default App;