
import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{
      background: "#111",
      padding: "20px 6%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px"
    }}>

      <h2 style={{color: "#ffc107"}}>
        🚕 DEV <span style={{color: "white"}}>CAB SERVICE</span>
      </h2>

      <nav style={{display: "flex", gap: "25px", flexWrap: "wrap"}}>
        <Link to="/" style={link}>Home</Link>
        <Link to="/about" style={link}>About</Link>
        <Link to="/contact" style={link}>Contact Us</Link>
      </nav>

      <Link to="/contact" style={{
        background: "#ffc107",
        padding: "12px 22px",
        color: "#111",
        textDecoration: "none",
        fontWeight: "bold",
        borderRadius: "5px"
      }}>
        Book Now
      </Link>

    </header>
  );
}

const link = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Header;
