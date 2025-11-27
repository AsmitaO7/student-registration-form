import React, { useState } from "react";

const StudentForm = ({ onSubmit }) => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    gender: "",
    cgpa: "",
    address: "",
    photo: null,
    signature: null,
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(student);
    setStudent({
      name: "",
      email: "",
      phone: "",
      course: "",
      gender: "",
      cgpa: "",
      address: "",
      photo: null,
      signature: null,
    });
    alert("Registration submitted successfully!");
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "100%",
    fontSize: "14px",
    marginBottom: "10px"
  };

  return (
    <div style={{
      maxWidth: "600px",
      margin: "40px auto",
      background: "#f9f9f9",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "25px" }}>Student Registration</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "15px" }}>
        <input type="text" name="name" value={student.name} onChange={handleChange} placeholder="Full Name" required style={inputStyle} />
        <input type="email" name="email" value={student.email} onChange={handleChange} placeholder="Email" required style={inputStyle} />
        <input type="tel" name="phone" value={student.phone} onChange={handleChange} placeholder="Phone Number" required style={inputStyle} />
        
        {/* Course Dropdown */}
        <select name="course" value={student.course} onChange={handleChange} required style={inputStyle}>
          <option value="">Select Course</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value="C++">C++</option>
          <option value=".Net">.Net</option>
        </select>

        {/* Gender Dropdown */}
        <select name="gender" value={student.gender} onChange={handleChange} required style={inputStyle}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        {/* CGPA Input */}
        <input 
          type="number" 
          name="cgpa" 
          value={student.cgpa} 
          onChange={handleChange} 
          placeholder="Aggregate CGPA (e.g., 8.5)" 
          step="0.01" 
          min="0" 
          max="10" 
          required 
          style={inputStyle} 
        />

        <textarea name="address" value={student.address} onChange={handleChange} placeholder="Address" required style={inputStyle} />

        {/* File Uploads */}
        <label>Upload Photo:</label>
        <input type="file" name="photo" onChange={handleFileChange} style={inputStyle} />

        <label>Upload Signature:</label>
        <input type="file" name="signature" onChange={handleFileChange} style={inputStyle} />

        <button type="submit" style={{
          padding: "12px",
          background: "#3498db",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          marginTop: "10px"
        }}>Submit</button>
      </form>
    </div>
  );
};

export default StudentForm;
