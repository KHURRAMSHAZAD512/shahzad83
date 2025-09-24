export default function HomePage() {
  return (
    <section
      style={{
        textAlign: "center",
        padding: "60px 20px",
      }}
    >
      <img
        src="/khurram.jpg"
        alt="Future Tech"
        style={{
          width: "20%",
          maxHeight: "450px",
          objectFit: "cover",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        }}
      />
      <h1
        style={{
          fontSize: "45px",
          marginTop: "30px",
          background: "linear-gradient(90deg,#0f2027,#2c5364)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Welcome to Future Tech Innovations
      </h1>
      <p
        style={{
          fontSize: "20px",
          marginTop: "15px",
          color: "#444",
          maxWidth: "700px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Exploring cutting-edge solutions in Artificial Intelligence, Robotics,
        and Space Technology for a smarter tomorrow.
      </p>
    </section>
  );
}
