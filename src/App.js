import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import OwnerView from "./components/OwnerView";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div>
      <StudentForm onSubmit={addStudent} />
      <OwnerView students={students} />
    </div>
  );
}

export default App;
