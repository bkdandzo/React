import { create } from "zustand";

const useStudentsStore = create((set) => ({
  students: [],

  addStudent: () =>
    set((state) => ({
      students: [...state.students, { ...student, id: Date.now() }],
    })),

  deleteStudent: (id) =>
    set((state) => ({
      students: state.students.filter((student) => student.id !== id),
    })),

  updateStudent: (id, updateData) =>
    set((state) => ({
      students: state.students.map((student) =>
        student.id === id ? { ...student, ...updateData } : student,
      ),
    })),
}));

export default useStudentsStore;
