import React from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import  '../styles/styles.css'

function Home() {
  return (
    <>
    <div className="hero-img">
        <img src="/home.jpeg" alt="University Campus"></img>


    </div>
   
      

 

      <div className="container">
        <h1>Welcome to Lebanese International University</h1>

        <section className="overview">
          <h2>Our Vision and Mission</h2>
          <p>
            Lebanese International University is a beacon of knowledge and
            excellence, committed to providing high-quality education and
            building future leaders. We believe in the importance of scientific
            research and community engagement to create a stimulating
            educational environment that keeps pace with global developments.
            We aim to graduate students equipped with essential skills for the
            job market.
          </p>
        </section>

        <section className="gallery">
          <h2>Campus Photos</h2>
          <div className="image-gallery">
            <img src="/hom.jpeg" alt="University Building" />
            <img
              src="homeee.jpeg"
              alt="University Library"
            />
            <img
              src="ho.jpeg"
              alt="Lecture Hall"
            />
            <img
              src="homee.jpeg"
              alt="Student Activity"
            />
          </div>
        </section>
      </div>

     </>
  );
}

export default Home;