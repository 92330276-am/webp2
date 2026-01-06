const express = require("express");
const mysql=require("mysql2");
const cors=require("cors");

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "liu", 
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to the database!");
});



// =============================================
// 2. (Students) - CRUD
// =============================================
app.get('/api/students', (req, res) => {
    db.query("SELECT * FROM Students", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.post('/api/students', (req, res) => {
    const { StudentName, Email, PhoneNumber, RegisteredCourse } = req.body;
    const sql = "INSERT INTO Students (Student_Name, Email, Phone_Number, Registered_Course_ID, Registration_Status) VALUES (?, ?, ?, ?, 'Pending')";
    db.query(sql, [StudentName, Email, PhoneNumber, RegisteredCourse], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Student added", id: result.insertId });
    });
});

// UPDATE all student information

app.put('/api/students/:id', (req, res) => {
    const { id } = req.params;
    const { StudentName, Email, PhoneNumber, RegisteredCourse, RegistrationStatus } = req.body;
    
    const sql = `UPDATE Students 
                 SET Student_Name = ?, 
                     Email = ?, 
                     Phone_Number = ?, 
                     Registered_Course_ID = ?, 
                     Registration_Status = ? 
                 WHERE Student_ID = ?`;
    
    db.query(sql, [StudentName, Email, PhoneNumber, RegisteredCourse, RegistrationStatus, id], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Updated successfully" });
    });
});

app.delete('/api/students/:id', (req, res) => {
    db.query("DELETE FROM Students WHERE Student_ID = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Student deleted" });
    });
});

// =============================================
// 3.(Courses) - CRUD
// =============================================
// 1. 
app.get('/api/courses', (req, res) => {
    db.query("SELECT * FROM courses", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// 2. 
app.post('/api/courses', (req, res) => {
    const { CourseName, Faculty, Duration, MajorID } = req.body;
 
    const sql = "INSERT INTO courses (Course_Name, Faculty_Specialization, Course_Duration, Major_ID) VALUES (?, ?, ?, ?)";
    db.query(sql, [CourseName, Faculty, Duration, MajorID], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "courses added", id: result.insertId });
    });
});

// 3.(Update)
app.put('/api/courses/:id', (req, res) => {
    const { id } = req.params;
    const { CourseName, Faculty, Duration, MajorID } = req.body;
   
    const sql = `UPDATE courses 
                 SET Course_Name = ?, 
                     Faculty_Specialization = ?, 
                     Course_Duration = ?, 
                     Major_ID = ? 
                 WHERE Course_ID = ?`; 
    
    db.query(sql, [CourseName, Faculty, Duration, MajorID, id], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Updated successfully" });
    });
});

// 4. (Delete)
app.delete('/api/courses/:id', (req, res) => {
  
    db.query("DELETE FROM courses WHERE Course_ID = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "courses deleted" });
    });
});
// =============================================
// Contact Messages – CRUD
// =============================================

app.get('/api/contact', (req, res) => {
    const sql = "SELECT * FROM Contact_Messages ORDER BY Created_At DESC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});


app.post('/api/contact', (req, res) => {
    const { name, email, subject } = req.body; 
    const sql = "INSERT INTO Contact_Messages (Sender_Name, Sender_Email, Subject) VALUES (?, ?, ?)";
    
    db.query(sql, [name, email, subject], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
         res.json({ message: "the message has been sent " });
    });
});


app.delete('/api/contact', (req, res) => {
    const sql = "DELETE FROM Contact_Messages";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "messages deleted" });
    });
});
// =============================================
// Majors Management – CRUD
// =============================================
//
app.get('/api/majors', (req, res) => {
    db.query("SELECT * FROM majors", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// 
app.post('/api/majors', (req, res) => {
    const { Major_Name, Major_Image } = req.body;
    const sql = "INSERT INTO majors (Major_Name, Major_Image) VALUES (?, ?)";
    db.query(sql, [Major_Name, Major_Image], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Success", id: result.insertId });
    });
});

// 
app.put('/api/majors/:id', (req, res) => {
    const { id } = req.params;
    const { Major_Name, Major_Image } = req.body;
    const sql = "UPDATE majors SET Major_Name = ?, Major_Image = ? WHERE Major_ID = ?";
    db.query(sql, [Major_Name, Major_Image, id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Updated" });
    });
});

// 
app.delete('/api/majors/:id', (req, res) => {
    db.query("DELETE FROM majors WHERE Major_ID = ?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: "Linked to courses" });
        res.json({ message: "Deleted" });
    });
});


app.listen(5000, () => {
  console.log("Backend running on port 5000");
});