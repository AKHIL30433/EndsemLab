import React, { useState } from "react";

export default function StudentFeedback() {
  const [form, setForm] = useState({
    name: "",
    roll: "",
    course: "",
    rating: "",
    feedback: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // simple validation
    if (!form.name || !form.roll || !form.course || !form.rating || !form.feedback) {
      alert("Please fill all fields!");
      return;
    }

    // In real app, send form data to backend API here
    console.log("Feedback Submitted: ", form);

    setSubmitted(true);
    setForm({ name: "", roll: "", course: "", rating: "", feedback: "" });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Student Feedback Form</h2>

      {submitted && <p style={styles.success}>Thank you! Feedback submitted ✔</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
        
        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="roll"
          placeholder="Roll Number"
          value={form.roll}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="course"
          placeholder="Course / Subject"
          value={form.course}
          onChange={handleChange}
          style={styles.input}
        />

        <select
          name="rating"
          value={form.rating}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Rate the Course</option>
          <option value="Excellent">Excellent ⭐⭐⭐⭐⭐</option>
          <option value="Good">Good ⭐⭐⭐⭐</option>
          <option value="Average">Average ⭐⭐⭐</option>
          <option value="Poor">Poor ⭐⭐</option>
        </select>

        <textarea
          name="feedback"
          placeholder="Write your feedback..."
          value={form.feedback}
          onChange={handleChange}
          style={{ ...styles.input, height: "100px" }}
        />

        <button type="submit" style={styles.button}>Submit Feedback</button>
      </form>
    </div>
  );
}

// Simple inline styles
const styles = {
  container: {
    maxWidth: "450px",
    margin: "30px auto",
    padding: "20px",
    borderRadius: "10px",
    background: "#f5f5f5",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px"
  },
  button: {
    padding: "12px",
    borderRadius: "6px",
    background: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px"
  },
  success: {
    color: "green",
    fontWeight: "bold",
    marginBottom: "10px",
    textAlign: "center"
  }
};
