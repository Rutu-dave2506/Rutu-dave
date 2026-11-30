
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{
      background: "#111",
      color: "white",
      padding: "40px 7%",
      textAlign: "center"
    }}>

      <h2 style={{color: "#ffc107"}}>
        🚕 DEV CAB SERVICE
      </h2>

      <p>Your Journey, Our Responsibility.</p>

      <div style={{margin: "25px"}}>
        <Link to="/" style={footerLink}>Home</Link>{" | "}
        <Link to="/about" style={footerLink}>About</Link>{" | "}
        <Link to="/contact" style={footerLink}>Contact Us</Link>
      </div>

      <hr style={{borderColor: "#444"}} />

      <p style={{marginTop: "20px"}}>
        © 2026 Dev Cab Service. All Rights Reserved.
      </p>

    </footer>
  );
}

const footerLink = {
  color: "white",
  textDecoration: "none"
};

export default Footer;
