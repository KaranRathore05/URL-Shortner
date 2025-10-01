// pages/about.js

import React from "react";

const About = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>About Me</h1>
      <p style={styles.text}>
        Hi! I'm Karan, a passionate developer who loves building web applications
        using modern technologies like Next.js and React.
      </p>

      <h2 style={styles.subHeading}>Contact Me</h2>
      <p style={styles.text}>Email: karan0797s@example.com</p>
      <p style={styles.text}>Phone: +91 9649013600</p>

      <form style={styles.form}>
        <input
          type="text"
          placeholder="Your Name"
          style={styles.input}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          style={styles.input}
          required
        />
        <textarea
          placeholder="Your Message"
          style={{ ...styles.input, height: "100px" }}
          required
        />
        <button type="submit" style={styles.button}>
          Send Message
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "20px",
  },
  subHeading: {
    fontSize: "1.5rem",
    marginTop: "30px",
  },
  text: {
    fontSize: "1rem",
    marginBottom: "10px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    marginTop: "20px",
    gap: "10px",
  },
  input: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#0070f3",
    color: "#fff",
    cursor: "pointer",
  },
};

export default About;
