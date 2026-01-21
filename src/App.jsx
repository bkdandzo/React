import React from "react";
import { useState } from "react";
import StudentsList from "./Components/StudentsList";
import StudentsList from "./Components/StudentsList";

const App = () => {
  //creating state - local state
  // const [students, setStudents] = useState([
  //   { name: "Kwesi", course: "React" },
  // ]);

  return (
    <div>
      <h1>Student Register</h1>
      <StudentsForm />
      <StudentsList />
    </div>
  );
};

export default App;
