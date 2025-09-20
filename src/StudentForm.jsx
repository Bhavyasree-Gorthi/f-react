import { useState } from "react";

function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !course) return;
    onAdd({ name, course });
    setName("");
    setCourse("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        padding: "20px",
        maxWidth: "400px",
        margin: "0 auto 20px",
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "10px", color: "#2e7d32" }}>
        Add New Student
      </h2>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "14px",
          outline: "none",
          transition: "0.2s",
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #43a047")}
        onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
      />

      <input
        type="text"
        placeholder="Enter course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "14px",
          outline: "none",
          transition: "0.2s",
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #43a047")}
        onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
      />

      <button
        type="submit"
        style={{
          padding: "10px",
          backgroundColor: "#43a047", // green button
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "0.3s",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#2e7d32")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#43a047")}
      >
        ➕ Add Student
      </button>
    </form>
  );
}

export default StudentForm;
