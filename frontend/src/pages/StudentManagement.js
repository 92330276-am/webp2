import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/styles.css';

function StudentManagement() {
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [isVisible, setIsVisible] = useState(false); 
    const [isEditVisible, setIsEditVisible] = useState(false); 
    
 
    const [editData, setEditData] = useState({
        id: '',
        StudentName: '',
        Email: '',
        PhoneNumber: '',
        RegisteredCourse: '',
        RegistrationStatus: ''
    });

    const [formData, setFormData] = useState({
        StudentName: '',
        Email: '',
        PhoneNumber: '',
        RegisteredCourse: ''
    });

    useEffect(() => {
        fetchStudents();
        fetchCourses();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/students');
            setStudents(response.data);
        } catch (error) { console.error("Error fetching students:", error); }
    };

    const fetchCourses = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/courses');
            setCourses(response.data);
        } catch (error) { console.error("Error fetching courses:", error); }
    };

    // دالة الإضافة (بقيت كما هي)
    const handleAddStudent = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/students', formData);
       
            setFormData({ StudentName: '', Email: '', PhoneNumber: '', RegisteredCourse: '' });
            setIsVisible(false);
            fetchStudents();
        } catch (error) { alert("Error adding student"); }
    };

    
    const handleEditClick = (student) => {
        setEditData({
            id: student.Student_ID,
            StudentName: student.Student_Name,
            Email: student.Email,
            PhoneNumber: student.Phone_Number,
            RegisteredCourse: student.Registered_Course_ID,
            RegistrationStatus: student.Registration_Status
        });
        setIsEditVisible(true);
        setIsVisible(false); 
        
        
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    };

    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/students/${editData.id}`, { 
                StudentName: editData.StudentName,
                Email: editData.Email,
                PhoneNumber: editData.PhoneNumber,
                RegisteredCourse: editData.RegisteredCourse,
                RegistrationStatus: editData.RegistrationStatus
            });
         
            setIsEditVisible(false);
            fetchStudents();
        } catch (error) { console.error("Update failed:", error); }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            try {
                await axios.delete(`http://localhost:5000/api/students/${id}`);
                fetchStudents();
            } catch (error) { console.error(error); }
        }
    };

    return (
        <div className="container">
            <h1> Student Management</h1>
            <div className="add-btn">
                <button onClick={() => {setIsVisible(!isVisible); setIsEditVisible(false);}}>
                    {isVisible ? 'Cancel' : '➕ Add New Student'}
                </button>
            </div>

            <table className="courses-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Course ID</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.Student_ID}>
                            <td>{student.Student_Name}</td>
                            <td>{student.Email}</td>
                            <td>{student.Phone_Number}</td>
                            <td>{student.Registered_Course_ID}</td>
                            <td>{student.Registration_Status}</td>
                            <td>
                                <button className="update-btn" onClick={() => handleEditClick(student)}>update</button>
                                <button className="delete-btn" onClick={() => handleDelete(student.Student_ID)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <hr />

            {/* --- (Add Student) --- */}
            {isVisible && (
                <div id="formContainer">
                    <h2>Register New Student</h2>
                    <form onSubmit={handleAddStudent} className="add-student-form">
                        <input type="text" placeholder="Student Name" value={formData.StudentName} required
                            onChange={(e) => setFormData({ ...formData, StudentName: e.target.value })} />
                        <input type="email" placeholder="Email" value={formData.Email} required
                            onChange={(e) => setFormData({ ...formData, Email: e.target.value })} />
                        <input type="text" placeholder="Phone" value={formData.PhoneNumber} required
                            onChange={(e) => setFormData({ ...formData, PhoneNumber: e.target.value })} />
                        <label>Select Course:</label>
                        <select value={formData.RegisteredCourse} required
                            onChange={(e) => setFormData({ ...formData, RegisteredCourse: e.target.value })}>
                            <option value="">-- Choose Course --</option>
                            {courses.map((c) => (<option key={c.Course_ID} value={c.Course_ID}>{c.Course_Name}</option>))}
                        </select>
                        <button type="submit" className="save-btn">Save Student</button>
                    </form>
                </div>
            )}

            {/* ---(Update Student) --- */}
            {isEditVisible && (
                <div id="formContainer" style={{ backgroundColor: '#f0f7ff', border: '2px solid #004a99' }}>
                    <h2>Update Student Info</h2>
                    <form onSubmit={handleUpdateSubmit} className="add-student-form">
                        <label>Student Name:</label>
                        <input type="text" value={editData.StudentName} required
                            onChange={(e) => setEditData({ ...editData, StudentName: e.target.value })} />
                        
                        <label>Email:</label>
                        <input type="email" value={editData.Email} required
                            onChange={(e) => setEditData({ ...editData, Email: e.target.value })} />
                        
                        <label>Phone:</label>
                        <input type="text" value={editData.PhoneNumber} required
                            onChange={(e) => setEditData({ ...editData, PhoneNumber: e.target.value })} />

                        <label>Status:</label>
                        <select value={editData.RegistrationStatus} onChange={(e) => setEditData({ ...editData, RegistrationStatus: e.target.value })}>
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                        </select>

                        <label>Course:</label>
                        <select value={editData.RegisteredCourse} required
                            onChange={(e) => setEditData({ ...editData, RegisteredCourse: e.target.value })}>
                            {courses.map((c) => (<option key={c.Course_ID} value={c.Course_ID}>{c.Course_Name}</option>))}
                        </select>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input type="submit" value="Update Data" style={{ backgroundColor: '#28a745' }} />
                            <button type="button" onClick={() => setIsEditVisible(false)} style={{ backgroundColor: '#dc3545', color: 'white', padding: '10px', borderRadius: '5px', border: 'none' }}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export default StudentManagement;