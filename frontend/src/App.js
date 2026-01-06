import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import StudentManagement from "./pages/StudentManagement";
import CourseManagement from "./pages/CourseManagement";
import Footer from './components/Footer';
import Header from './components/Header';

import Major from "./pages/Major";





function App() {
  return (
    <Router>
        <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/students" element={<StudentManagement />} />
        <Route path="/courses" element={<CourseManagement />} />
       <Route path="/major" element={<Major/>} />
     
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;