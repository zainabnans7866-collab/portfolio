import profile from "../assets/za.jpg";

function Hero() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <img
        src={profile}
        alt="profile"
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          objectFit: "cover",
          border: "3px solid red"
        }}
      />

      <h1>Your Name</h1>

      <p>Student Portfolio</p>

    </div>
  );
}

export default Hero;