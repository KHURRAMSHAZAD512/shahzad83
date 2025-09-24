export default function AboutPage() {
  return (
    <section
      style={{
        padding: "60px 20px",
        maxWidth: "900px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "38px",
          color: "#0f2027",
        }}
      >
        👨‍💻 About Us
      </h1>
      <p
        style={{
          fontSize: "18px",
          marginTop: "20px",
          color: "#444",
          lineHeight: "1.6",
        }}
      >
        Future Tech Innovations is a visionary company working to bring
        futuristic technologies into the real world. From Artificial
        Intelligence to Space Technology, we are building solutions that
        redefine human progress.
      </p>

      <div
        style={{
          marginTop: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ color: "#2c5364" }}>🌍 Our Mission</h3>
          <p>To create sustainable, intelligent, and futuristic solutions.</p>
        </div>
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ color: "#2c5364" }}>🚀 Our Vision</h3>
          <p>To lead humanity into a smarter and interplanetary future.</p>
        </div>
      </div>
    </section>
  );
}
