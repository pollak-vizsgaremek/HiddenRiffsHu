import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";

export default function Bejelentkezés() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function login() {
    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.msg ?? "Hiba a bejelentkezés során!");
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Hiba a bejelentkezés során!",
      );
    }
  }

  return (
    <>
      <div>
        <div className="navbar">
          <h1 className="cim">HiddenRiffsHu</h1>
          <h4 className="szlogen">Ahol a dalok felszínre törnek</h4>
          <h3 className="felirat">Bejelentkezés</h3>
        </div>
        <div className="loginreg_form">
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
        </div>
      </div>
      <ToastContainer />
    </>
  );
}
