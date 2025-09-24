export default function ContactPage() {
  return (
    <section
      style={{
        padding: "60px 20px",
        maxWidth: "700px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "38px", color: "#0f2027" }}>📩 Contact Us</h1>
      <p style={{ fontSize: "18px", marginTop: "10px", color: "#555" }}>
        Have a project idea or want to collaborate? Get in touch with us.
      </p>

      <form
        style={{
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        />
        <input
          type="email"
          placeholder="Your Email"
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            fontSize: "16px",
            resize: "none",
          }}
        ></textarea>
        <button
          type="submit"
          style={{
            background: "linear-gradient(90deg,#0f2027,#2c5364)",
            color: "white",
            padding: "14px",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          🚀 Send Message
        </button>
      </form>

      <div style={{ marginTop: "40px", textAlign: "left" }}>
        <h2 style={{ color: "#2c3e50" }}>📞 Reach Us At:</h2>
        <p>📧 Email: hello@futuretech.com</p>
        <p>☎ Phone: +123-456-7890</p>
        <p>🏢 Address: 101 Innovation Street, Tech City</p>
      </div>
    </section>
  );
}
