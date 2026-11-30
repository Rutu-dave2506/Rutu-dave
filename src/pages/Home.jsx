
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{fontFamily: "Arial"}}>

      {/* Hero Section */}
      <section style={{
        minHeight: "570px",
        backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.85), rgba(0,0,0,.15)),
        url("https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1600")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        padding: "50px 8%",
        color: "white"
      }}>

        <div style={{maxWidth: "600px"}}>

          <h3 style={{color: "#ffc107", letterSpacing: "3px"}}>
            WELCOME TO DEV CAB SERVICE
          </h3>

          <h1 style={{fontSize: "55px", margin: "20px 0"}}>
            YOUR RIDE,
            <br />
            YOUR <span style={{color: "#ffc107"}}>COMFORT!</span>
          </h1>

          <p style={{fontSize: "18px", lineHeight: "1.8"}}>
            Book your taxi with Dev Cab Service.
            Safe journeys, professional drivers and
            affordable prices for every destination.
          </p>

          <Link to="/contact" style={{
            display: "inline-block",
            background: "#ffc107",
            color: "#111",
            padding: "16px 30px",
            marginTop: "25px",
            textDecoration: "none",
            fontWeight: "bold",
            borderRadius: "5px"
          }}>
            BOOK YOUR RIDE →
          </Link>

        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{
        padding: "65px 7%",
        textAlign: "center"
      }}>

        <h1 style={{fontSize: "35px"}}>
          WHY CHOOSE DEV CAB?
        </h1>

        <p style={{color: "#777"}}>
          We make your journey comfortable and memorable.
        </p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
          marginTop: "40px"
        }}>

          {[
            ["🚕", "Easy Booking", "Book your taxi easily."],
            ["🛡️", "Safe Journey", "Your safety is our priority."],
            ["💰", "Best Price", "Affordable taxi services."]
          ].map((item, index) => (

            <div key={index} style={{
              background: "#fff8df",
              padding: "30px",
              width: "250px",
              borderRadius: "10px",
              borderBottom: "4px solid #ffc107"
            }}>
              <h1>{item[0]}</h1>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </div>

          ))}

        </div>
      </section>

      {/* Taxi Image Section */}
      <section style={{
        background: "#171717",
        color: "white",
        padding: "55px 8%",
        display: "flex",
        alignItems: "center",
        gap: "35px",
        flexWrap: "wrap"
      }}>

        <img
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900"
          alt="Dev Cab taxi car"
          style={{
            width: "100%",
            maxWidth: "450px",
            borderRadius: "12px"
          }}
        />

        <div style={{flex: "1", minWidth: "250px"}}>
          <h1 style={{color: "#ffc107"}}>
            Travel With Comfort!
          </h1>

          <p style={{lineHeight: "1.8"}}>
            From city rides to outstation journeys,
            Dev Cab Service is always ready for you.
            Enjoy a comfortable and reliable ride.
          </p>

          <Link to="/contact" style={{
            display: "inline-block",
            background: "#ffc107",
            color: "#111",
            padding: "14px 25px",
            textDecoration: "none",
            marginTop: "20px",
            fontWeight: "bold"
          }}>
            Book Now
          </Link>
        </div>

      </section>

    </div>
  );
}

export default Home;
