import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";

export default function Bejelentkezés() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


  const navigate = useNavigate();

  async function login() {
    const response = await fetch("api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    })
    if (!response.ok) {
      throw new Error("Hiba a bejelentkezés során!");
    }
    navigate("/");
  }

  return (
    <>
      <div>
        <div className="navbar"></div>
        <form action="">
          <h3>Bejelentkezés</h3>
          <input
            id="username"
            type="text"
            placeholder="felhasználónév"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            id="password"
            type="password"
            placeholder="jelszó"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="button" onClick={login}>
            Bejelentkezés
          </button>
        </form>
      </div>
      <ToastContainer />
    </>
  );
}
