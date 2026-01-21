import { useState } from "react";
import useUsersStore from "../store/usersStore";

const TodoForms = () => {
  const addNewUser = useUsersStore((state) => state.addNewUser);

  //   UseState
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleContact = (e) => {
    setContact(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newUser = {
      name,
      email,
      contact,
    };

    addNewUser(newUser);
    setName("");
    setEmail("");
    setContact("");
  };

  return (
    <>
      <div className="flex items-center justify-center">
        <div className="text-center items-center justify-center">
          <form
            className="mt-10 bg-gray-300 w-[1000px] h-95 rounded-xl shadow-lg max-w-md mx-auto space-y-6"
            onSubmit={handleSubmit}
          >
            <h1 className="text-4xl font-extrabold p-5">Get in Touch</h1>

            <label htmlFor="name">Name</label>
            <input
              className="ml-10 p-3 border-2 border-indigo-600 h-10 rounded-lg w-70"
              type="text"
              id="name"
              placeholder="Type your name"
              value={name}
              onChange={handleName}
            />

            <br />

            <label htmlFor="email">Email</label>
            <input
              className="ml-12 p-3 border-2 border-indigo-600 h-10 w-70 rounded-lg"
              type="email"
              id="email"
              placeholder="Type your email"
              value={email}
              onChange={handleEmail}
            />

            <br />

            <label htmlFor="contact">Contact</label>
            <input
              className="ml-8 p-3 border-2 border-indigo-600 h-10 w-70 rounded-lg"
              type="tel"
              id="contact"
              placeholder="Type your contact info"
              value={contact}
              onChange={handleContact}
            />

            <br />

            <button
              type="submit"
              className="px-9 py-4 bg-gradient-to-br from-purple-600 to-blue-500 text-white font-semibold text-lg rounded-2xl shadow-xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:-translate-y-1 transition-all duration-300 h-14"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default TodoForms;
