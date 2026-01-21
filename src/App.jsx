import { useState } from "react";
import TodoForms from "./Components/TodoForms";
import TodoList from "./Components/TodoList";

function App() {
  // const [user, setUser] = useState([
  //   { name: "Bless", email: "blesskojo@mail.com" },
  // ]);

  //Add New User Function
  // const addNewUser = (newUser) => {
  //   [...user, newUser]
  //   setUser([...user, newUser]);
  // };

  const editUser = (userId, newDetails) => {
    let arr = users.map((user) => {
      if (user.id === userId) {
        return newDetails;
      } else {
        return user;
      }
    });
    setUsers(arr);
  };

  const deleteUser = (userId) => {
    let deletedUsers = users.filter((user) => {
      if (user.id !== userId) {
        return user;
      }
    });
    setUsers(deletedUsers);
  };

  return (
    <div className="flex justify-around m-10 p-5 border-2">
      <TodoForms />
      <TodoList />
    </div>
  );
}

export default App;
