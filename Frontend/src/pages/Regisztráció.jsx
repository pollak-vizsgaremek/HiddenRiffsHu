import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";

export default function Regisztáció() {
  const [fullName, setfullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  function register() {
    const newUser = {
      fullName,
      username,
      email,
      password,
    };

    fetch("http://localhost:3300/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then(() => {
        Navigate("/");
      })
      .catch(() => {
        toast("Sikertelen regisztráció!", {
          position: "top-right",
          type: "error",
          theme: "dark",
        });
      });
  }

  return (
    <>
      <div>
        <div className="navbar"></div>
        <h3>Regisztráció</h3>
        <input
          id="fullName"
          type="text"
          placeholder="teljes név"
          required
          value={fullName}
          onChange={(e) => setfullName(e.target.value)}
        />
        <input
          id="username"
          type="text"
          placeholder="felhasználónév"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          id="email"
          type="text"
          placeholder="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          id="password"
          type="password"
          placeholder="jelszó"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="button" onClick={register}>
          Regisztráció
        </button>
      </div>
      <ToastContainer />
    </>
  );
}
