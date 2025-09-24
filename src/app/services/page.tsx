export default function ServicesPage() {
  return (
    <section
      style={{
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "38px", color: "#0f2027" }}>🛠 Our Services</h1>
      <p style={{ fontSize: "18px", marginTop: "15px", color: "#555" }}>
        We provide cutting-edge solutions in emerging technologies.
      </p>

      <div
        style={{
          marginTop: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ color: "#2c5364" }}>🤖 Artificial Intelligence</h3>
          <p>AI solutions that power industries and make life easier.</p>
        </div>
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ color: "#2c5364" }}>🛰 Space Technology</h3>
          <p>Innovations that help humanity explore the universe.</p>
        </div>
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ color: "#2c5364" }}>⚡ Renewable Energy</h3>
          <p>Clean and sustainable solutions for a greener future.</p>
        </div>
      </div>
    </section>
  );
}
