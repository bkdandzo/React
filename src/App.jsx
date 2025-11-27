import React from "react";
import { useState } from "react";
import TodoForms from "./Components/TodoForms";
import TodoList from "./Components/TodoList";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [user, setUser] = useState([
    { name: "Bless", email: "blesskojo@mail.com", id: uuidv4() },
    { name: "Sam", email: "sam@email.com", id: uuidv4() },
  ]);

  //Add New User Function
  const addNewUser = () => {
    //[...user, newUser]
    setUser([...user, newUser]);
    console.log(user);
    console.log(newUser);
  };

  console.log(user.name);

  return (
    <div className="flex justify-around m-10 p-5 border-2">
      <TodoForms addUser={addNewUser} />
      <TodoList user={user} />
    </div>
  );
}

export default App;
