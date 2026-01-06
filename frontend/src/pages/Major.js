import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/styles.css';

function MajorsList() {
    const [majors, setMajors] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({ Major_Name: '', Major_Image: '' });

   
    const images = ["ComputerScience.jpg", "BioChemistry.jpg", "GraphicDesign.jpg", "Pharmacy.jpg"];

    useEffect(() => { fetchMajors(); }, []);

    const fetchMajors = async () => {
        const res = await axios.get('http://localhost:5000/api/majors');
        setMajors(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                await axios.put(`http://localhost:5000/api/majors/${editId}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/majors', formData);
            }
            resetForm();
            fetchMajors();
        } catch (err) { alert("Error saving data"); }
    };

    const resetForm = () => {
        setFormData({ Major_Name: '', Major_Image: '' });
        setIsVisible(false);
        setIsEditMode(false);
    };

    return (
        <div className="container">
            <div className="header-flex">
                <h1>Majors Management</h1>
                <button className="add-btn" onClick={() => setIsVisible(!isVisible)}>
                    {isVisible ? '✖ Close' : '➕ Add Major'}
                </button>
            </div>

            {isVisible && (
                <div className="form-container">
                    <form onSubmit={handleSubmit} className="major-form-ui">
                        <input type="text" placeholder="Major Name" value={formData.Major_Name} required 
                               onChange={e => setFormData({...formData, Major_Name: e.target.value})} />
                        
                        <select value={formData.Major_Image} required onChange={e => setFormData({...formData, Major_Image: e.target.value})}>
                            <option value="">-- Select Icon --</option>
                            {images.map(img => <option key={img} value={img}>{img}</option>)}
                        </select>
                        <button type="submit" className="save-btn">{isEditMode ? 'Update' : 'Save'}</button>
                    </form>
                </div>
            )}

            <div className="majors-grid">
                {majors.map((m) => (
                    <div className="major-card" key={m.Major_ID}>
                        <div className="card-img-box">
                           
                            <img src={require(`../assests/${m.Major_Image}`)} alt="major" />
                        </div>
                        <h3>{m.Major_Name}</h3>
                        <div className="card-btns">
                            <button className="edit-btn-sm" onClick={() => {
                                setFormData({Major_Name: m.Major_Name, Major_Image: m.Major_Image});
                                setEditId(m.Major_ID);
                                setIsEditMode(true);
                                setIsVisible(true);
                            }}>Update</button>
                            
                            <button className="del-btn-sm" onClick={() => {
                                if(window.confirm("Delete?")) axios.delete(`http://localhost:5000/api/majors/${m.Major_ID}`).then(fetchMajors);
                            }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MajorsList;