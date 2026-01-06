
import React, { useState, useEffect } from "react";
import axios from "axios"; 
import "../styles/styles.css";


function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
    });

    const [submittedData, setSubmittedData] = useState([]);

    
    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/contact");
            setSubmittedData(response.data);
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/api/contact", formData);
            { alert("the message has been sent "); }
            setFormData({ name: "", email: "", subject: "" });
            fetchMessages(); 
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

   
    const handleClear = async () => {
        if (window.confirm("Are you sure you want to clear all history?")) {
            try {
                await axios.delete("http://localhost:5000/api/contact");
                setSubmittedData([]);
            } catch (error) {
                console.error("Error clearing history:", error);
            }
        }
    };

  return (
    <div className="container">
        <h1>Contact Us</h1>
      <div className="contact-info">
                <h3>Contact Information</h3>
                <p><strong>Address:</strong> Tall Abbas, Akkar, Lebanon</p>
                <p><strong>Phone:</strong> +961 26 695 488</p>
                <p><strong>Email:</strong> info@fliu.edu.lb</p>
                 <div className="map">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.5388084358594!2d36.05881007574477!3d34.57998247295624!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1521f10f4d9b77b3%3A0xc2f50db42971001f!2sLebanese%20International%20University%20-%20Akkar%20Campus!5e0!3m2!1sen!2slb!4v1721824537123!5m2!1sen!2slb"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="University Location"
                    ></iframe>
                </div>
            </div>


          <section className="contact-form">
                <h2>Send Us a Message</h2>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">Full Name:</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} />

                    <label htmlFor="email">Email Address:</label>
                    <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} />

                    <label htmlFor="subject">Subject:</label>
                    <input type="text" id="subject" name="subject" required value={formData.subject} onChange={handleChange} />

                    <button type="submit" className="btn btn-primary">Send Message</button>
                </form>
            </section>

            {submittedData.length > 0 && (
                <section className="submission-history">
                    <h2>Messages Sent History ({submittedData.length})</h2>
                    <button onClick={handleClear} className="btn btn-delete" style={{ marginBottom: '15px', backgroundColor: 'red', color: 'white' }}>
                        Clear History
                    </button>
                    <table>
                        <thead>
                            <tr>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Subject</th>
                            </tr>
                        </thead>
                        <tbody>
                            {submittedData.map((data, index) => (
                                <tr key={index}>
                                  
                                    <td>{data.Sender_Name || data.name}</td>
                                    <td>{data.Sender_Email || data.email}</td>
                                    <td>{data.Subject || data.subject}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            )}
        </div>
    );
}

export default Contact;