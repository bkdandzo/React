import { useState } from "react";
import useUsersStore from "../store/usersStore";
import TodoModal from "./TodoModal";

const TodoList = () => {
  const users = useUsersStore((state) => state.users);

  const editUser = useUsersStore((state) => state.editUser);
  const deleteUser = useUsersStore((state) => state.deleteUser);

  const [userToEdit, setUserToEdit] = useState(null);

  const handleUpdate = (id, name, email, contact) => {
    setUserToEdit(null);
    editUser(id, { name, email, contact });
  };

  return (
    <div>
      <h1 className="text-xl font-extrabold text-center">My List</h1>
      <div>
        {users.map((user) => {
          return (
            <div className="border border-grey-500 rounded-2xl p-3 w-100">
              <div key={user.id} className="font-mono font-semibold">
                <p>Name:{user.name}</p>
                <p>Email:{user.email}</p>

                <p>Contact:{user.contact}</p>
              </div>

              <div>
                <button
                  type="submit"
                  className="mr-5 px-7 py-3 bg-red-400 text-white font-semibold text-m rounded-2xl shadow-xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:-translate-y-1 transition-all duration-300 h-11"
                  onClick={() => setUserToEdit(user)}
                >
                  EDIT
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 bg-green-400 text-white font-semibold text-m rounded-2xl shadow-xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:-translate-y-1 transition-all duration-300 h-11"
                  onClick={() => deleteUser(user.id)}
                >
                  DELETE
                </button>
              </div>
            </div>
          );
        })}
        {userToEdit && (
          <TodoModal
            user={userToEdit}
            onUpdate={handleUpdate}
            onCancel={() => setUserToEdit(null)}
          />
        )}
      </div>
    </div>
  );
};

export default TodoList;
