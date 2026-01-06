import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/styles.css';

function CourseManagement() {
    const [courses, setCourses] = useState([]);
    const [majors, setMajors] = useState([]); 
    const [isVisible, setIsVisible] = useState(false);
    const [isEditVisible, setIsEditVisible] = useState(false);
    
    // add
    const [formData, setFormData] = useState({
        CourseName: '',
        Faculty: '',
        Duration: '',
        MajorID: ''
    });

    // update form
    const [editData, setEditData] = useState({
        id: '',
        CourseName: '',
        Faculty: '',
        Duration: '',
        MajorID: ''
    });

    useEffect(() => {
        fetchCourses();
        fetchMajors();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/courses');
            setCourses(response.data);
        } catch (error) { console.error(error); }
    };

    const fetchMajors = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/majors');
            setMajors(response.data);
        } catch (error) { console.error(error); }
    };

    // add
    const handleAddCourse = async (e) => {
        e.preventDefault();
        try {
          
            await axios.post('http://localhost:5000/api/courses', {
                CourseName: formData.CourseName,
                Faculty: formData.Faculty,
                Duration: formData.Duration,
                MajorID: formData.MajorID
            });
         
            setFormData({ CourseName: '', Faculty: '', Duration: '', MajorID: '' });
            setIsVisible(false);
            fetchCourses();
        } catch (error) { alert("Error adding course"); }
    };

    // update
    const handleEditClick = (course) => {
        setEditData({
            id: course.Course_ID,
            CourseName: course.Course_Name,
            Faculty: course.Faculty_Specialization,
            Duration: course.Course_Duration,
            MajorID: course.Major_ID
        });
        setIsEditVisible(true);
        setIsVisible(false);
    };

    // Update)
    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/courses/${editData.id}`, {
                CourseName: editData.CourseName,
                Faculty: editData.Faculty,
                Duration: editData.Duration,
                MajorID: editData.MajorID
            });
           
            setIsEditVisible(false);
            fetchCourses();
        } catch (error) { alert("Update failed"); }
    };

    // delete
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            try {
                await axios.delete(`http://localhost:5000/api/courses/${id}`);
                fetchCourses();
            } catch (error) { alert("Delete failed"); }
        }
    };

    return (
        <div className="container">
            <h1>Course Management</h1>
            <button className="add-btn" onClick={() => {setIsVisible(!isVisible); setIsEditVisible(false)}}>
                {isVisible ? 'Cancel' : '➕ Add New Course'}
            </button>

            <table className="courses-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Course Name</th>
                        <th>Faculty</th>
                        <th>Duration</th>
                        <th>Major ID</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {courses.map((c) => (
                        <tr key={c.Course_ID}>
                            <td>{c.Course_ID}</td>
                            <td>{c.Course_Name}</td>
                            <td>{c.Faculty_Specialization}</td>
                            <td>{c.Course_Duration} Weeks</td>
                            <td>{c.Major_ID}</td>
                            <td>
                                <button className="update-btn" onClick={() => handleEditClick(c)}>Edit</button>
                                <button className="delete-btn" onClick={() => handleDelete(c.Course_ID)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* add*/}
            {isVisible && (
                <div id="formContainer">
                    <h3>Register New Course</h3>
                    <form onSubmit={handleAddCourse} className="add-course-form">
                        <input type="text" placeholder="Name" required onChange={(e) => setFormData({...formData, CourseName: e.target.value})} />
                        <input type="text" placeholder="Faculty" required onChange={(e) => setFormData({...formData, Faculty: e.target.value})} />
                        <input type="number" placeholder="Duration" required onChange={(e) => setFormData({...formData, Duration: e.target.value})} />
                        <select required onChange={(e) => setFormData({...formData, MajorID: e.target.value})}>
                            <option value="">-- Choose Major --</option>
                            {majors.map(m => <option key={m.Major_ID} value={m.Major_ID}>{m.Major_Name}</option>)}
                        </select>
                        <button type="submit" className="save-btn">Save Course</button>
                    </form>
                </div>
            )}

            {/* update*/}
            {isEditVisible && (
                <div id="formContainer" style={{ border: '2px solid #28a745' }}>
                    <h3>Update Course</h3>
                    <form onSubmit={handleUpdateSubmit} className="add-student-form">
                        <input type="text" value={editData.CourseName} onChange={(e) => setEditData({...editData, CourseName: e.target.value})} />
                        <input type="text" value={editData.Faculty} onChange={(e) => setEditData({...editData, Faculty: e.target.value})} />
                        <input type="number" value={editData.Duration} onChange={(e) => setEditData({...editData, Duration: e.target.value})} />
                        <select value={editData.MajorID} onChange={(e) => setEditData({...editData, MajorID: e.target.value})}>
                            {majors.map(m => <option key={m.Major_ID} value={m.Major_ID}>{m.Major_Name}</option>)}
                        </select>
                        <button type="submit" className="save-btn">Update Data</button>
                        <button type="button" onClick={() => setIsEditVisible(false)}>Cancel</button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default CourseManagement;