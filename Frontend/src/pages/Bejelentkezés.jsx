import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";

export default function Bejelentkezés() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  //function getUsername() {
  //fetch("").then(async (res) => {
  // const data = await res.json();
  //
  // setUsername(data);
  //});
  //}

  //useEffect(() => {
  //  getUsername();
  //}, []);

  function login() {
    fetch("http://localhost:3300/users")
      .then(() => {
        Navigate("/");
      })
      .catch(() => {
        toast("Sikertelen bejelentkezés!", {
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
