
import React from "react";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for choosing Dev Cab Service!");
    e.target.reset();
  };

  return (
    <section style={{
      background: "#fff8df",
      padding: "60px 8%",
      display: "flex",
      gap: "40px",
      flexWrap: "wrap"
    }}>

      <div style={{flex: "1", minWidth: "250px"}}>
        <h2 style={{color: "#d99e00"}}>BOOK YOUR RIDE</h2>
        <h1>Let's Go Somewhere!</h1>
        <h3>🚕 DEV CAB SERVICE</h3>
        <p>Safe and comfortable taxi rides.</p>
        <h3>📞 Contact Us</h3>
        <p>Book your cab today!</p>
      </div>

      <form onSubmit={handleSubmit} style={{
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        width: "100%",
        maxWidth: "450px"
      }}>

        <h2>Book Your Taxi</h2>

        {["Full Name", "Mobile Number", "Pickup Location", "Drop Location"].map((item, i) => (
          <input
            key={i}
            placeholder={item}
            type={i === 1 ? "tel" : "text"}
            pattern={i === 1 ? "[0-9]{10}" : undefined}
            required
            style={inputStyle}
          />
        ))}

        <input type="date" required style={inputStyle}/>

        <button type="submit" style={{
          width: "100%",
          background: "#ffc107",
          border: "none",
          padding: "15px",
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          BOOK my TAXI →
        </button>

      </form>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  margin: "10px 0",
  boxSizing: "border-box",
  border: "1px solid #ddd",
  borderRadius: "5px"
};

export default Contact;
