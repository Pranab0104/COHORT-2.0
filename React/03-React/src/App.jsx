import React, { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [allUser, setAllUser] = useState([]);

  const handler = (e) => {
    e.preventDefault();

    const newUser = {
    name: name,
    email: email,
  };

    const olduser = [...allUser, newUser];
    olduser.push(name);
    console.log(olduser);

    setAllUser(olduser);

    setName("");
    setEmail("");
  };

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center p-4">
      <form
        onSubmit={(e) => {
          handler(e);
        }}
        className=" w-full max-w-2xl p-6 md:p-8 rounded-2xl flex flex-col gap-6 text-amber-100 shadow-2xl"
      >
        <div className="text-center mb-2">
          <h2 className="text-4xl font-bold">Contact Me</h2>
          <p className="text-amber-200 mt-2">
            Have a project or opportunity? Let's talk.
          </p>
        </div>

        <label
          htmlFor="name"
          className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4"
        >
          <span className="text-2xl md:text-3xl md:w-28">Name:</span>

          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="Enter your First & Last name"
            className="h-14 w-full border-2 border-gray-400 rounded-2xl px-4 text-lg text-white text-center outline-none bg-transparent placeholder:text-amber-200 focus:border-amber-200 focus:ring-2 focus:ring-amber-200/30 transition"
          />
        </label>

        <label
          htmlFor="email"
          className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4"
        >
          <span className="text-2xl md:text-3xl md:w-28">Email:</span>

          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            placeholder="Enter your email ID"
            className="h-14 w-full border-2 border-gray-400 rounded-2xl px-4 text-lg text-white text-center outline-none bg-transparent placeholder:text-amber-200 focus:border-amber-200 focus:ring-2 focus:ring-amber-200/30 transition"
          />
        </label>

        <label
          htmlFor="message"
          className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4"
        >
          <span className="text-2xl md:text-3xl md:w-28 md:pt-3">Message:</span>

          <textarea
            id="message"
            rows="3"
            placeholder="Tell me about your project..."
            className="w-full border-2 border-gray-400 rounded-2xl p-4 text-lg text-white text-center outline-none resize-none bg-transparent placeholder:text-amber-200 focus:border-amber-200 focus:ring-2 focus:ring-amber-200/30 transition"
          />
        </label>

        <button
          type="submit"
          className="h-14 w-full md:w-60 self-center text-xl font-semibold border-2 border-amber-200 rounded-2xl px-6 hover:bg-amber-200 hover:text-red-700 transition duration-300"
        >
          Send Message
        </button>
      </form>

      {allUser.map(function (elem, idx) {
        return <div>
          <h2 key={idx}>{elem.name}</h2>
          <h3 key={idx}>{elem.email}</h3>
        </div>;
      })}
    </div>
  );
};

export default App;
