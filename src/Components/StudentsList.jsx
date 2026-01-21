import React from "react";
import useStudentsStore from "../store/studentsStore";

const StudentsList = () => {
  const students = useStudentsStore((state) => state.students);

  const deleteStudent = useStudentsStore((state) => state.deleteStudent);
  const updateStudent = useStudentsStore((state) => state.updateStudent);
  return (
    <div>
      <ul>
        {students.map((student) => (
          <li key={student.id} style={{ backgroundColor: "green" }}>
            {student.name} {student.course}{" "}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentsList;
