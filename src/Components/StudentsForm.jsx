import React from "react";
import { useState } from "react";

import useStudentsStore from "../store/studentsStore";

const StudentsForm = () => {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const students = useStudentsStore((state) => state.students)

  const handleSubmit = (e) => {
    e.preventDefault();

    // const newStudent = {
    //   id: Date.now(),
    //   name,
    //   course,
    // };

    // setStudents((prevStudents) => [...prevStudents, newStudent]);

    // basic validation: no empty inputs
    //create a condition to avoid people from submitting empty forms
    if (!name.trim() || !course.trim()) {
      //if the there's no data in the input box, trim the useState string"" from (" ") to ("") and alert('please fill the form')

      alert("Please fill the form");
      return;
    }
    setName("");
    setCourse("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={course} onChange={(e) => setCourse(e.target.value)} />
      <button>Add Student</button>
    </form>
  );
};

export default StudentsForm;
