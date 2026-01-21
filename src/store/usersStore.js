import { create } from "zustand";

const useUsersStore = create((set) => ({
  users: [
    { name: "Kojo Kay", email: "kojokay@mail.com", contact: "+233 555211417" },
  ],

  addNewUser: (newUser) =>
    set((state) => ({
      users: [...state.users, { ...newUser, id: Date.now() }],
    })),

  editUser: (userId, newDetails) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === userId ? newDetails : user
      ),
    })),

  deleteUser: (userId) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== userId),
    })),
}));

export default useUsersStore;
