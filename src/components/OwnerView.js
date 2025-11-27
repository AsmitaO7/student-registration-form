import React from "react";

const OwnerView = ({ students }) => {
  return (
    <div style={{ maxWidth: "1000px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Registered Students</h2>

      {students.length === 0 ? (
        <p style={{ textAlign: "center" }}>No students registered yet.</p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          {students.map((s, index) => (
            <div key={index} style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
            }}>
              <h3 style={{ marginBottom: "10px", color: "#333" }}>{s.name}</h3>
              <p><strong>Email:</strong> {s.email}</p>
              <p><strong>Phone:</strong> {s.phone}</p>
              <p><strong>Course:</strong> {s.course}</p>
              <p><strong>Gender:</strong> {s.gender}</p>
              <p><strong>CGPA:</strong> {s.cgpa}</p>
              <p><strong>Address:</strong> {s.address}</p>

              {/* Display uploaded Photo */}
              <p><strong>Photo:</strong></p>
              {s.photo ? (
                <img 
                  src={URL.createObjectURL(s.photo)} 
                  alt="Photo" 
                  style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px" }} 
                />
              ) : (
                <span>Not uploaded</span>
              )}

              {/* Display uploaded Signature */}
              <p><strong>Signature:</strong></p>
              {s.signature ? (
                <img 
                  src={URL.createObjectURL(s.signature)} 
                  alt="Signature" 
                  style={{ width: "150px", height: "50px", objectFit: "contain", borderRadius: "4px" }} 
                />
              ) : (
                <span>Not uploaded</span>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerView;
