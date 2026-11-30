
import React from "react";

function About() {
  return (
    <section style={{
      padding: "65px 8%",
      display: "flex",
      alignItems: "center",
      gap: "40px",
      flexWrap: "wrap"
    }}>

      <img
        src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=900"
        alt="Taxi service"
        style={{width: "100%", maxWidth: "450px", borderRadius: "12px"}}
      />

      <div style={{flex: "1", minWidth: "250px"}}>
        <h4 style={{color: "#d99e00"}}>ABOUT DEV CAB SERVICE</h4>
        <h1>Your Journey, Our Responsibility</h1>

        <p style={{lineHeight: "1.8", color: "#555"}}>
          Dev Cab Service provides safe, reliable and
          comfortable taxi services. Our mission is to
          make every journey easy and affordable.
        </p>

        <h3>✔ Professional Drivers</h3>
        <h3>✔ Comfortable Cars</h3>
        <h3>✔ Affordable Prices</h3>
      </div>

    </section>
  );
}

export default About;
