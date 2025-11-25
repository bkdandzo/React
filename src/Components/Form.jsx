import { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const submit = (e) => {
    e.preventDefault();
    console.log(name);
    console.log(email);
    console.log(password);
    alert("Congrats! You successfully subitted your form!");
  };

  return (
    <>
      <div className="flex items-center justify-center">
        <div className="text-center items-center justify-center">
          <form
            className="mt-10 bg-gray-300 w-[1000px] h-97 rounded-xl shadow-lg max-w-md mx-auto space-y-6"
            onSubmit={submit}
          >
            <h1 className="text-4xl font-extrabold p-5">Where They Meet</h1>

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

            <label htmlFor="password">Password</label>
            <input
              className="ml-4 p-3 border-2 border-indigo-600 h-10 w-70 rounded-lg"
              type="password"
              id="password"
              placeholder="Type your password here"
              value={password}
              onChange={handlePassword}
            />

            <br />

            <button
              type="submit"
              className="px-10 py-5 bg-gradient-to-br from-purple-600 to-blue-500 text-white font-semibold text-lg rounded-2xl shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 hover:-translate-y-1 transition-all duration-300 h-15"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Form;
