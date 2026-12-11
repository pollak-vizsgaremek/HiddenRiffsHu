import { useState } from "react";
import { useNavigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";

export default function Regisztáció() {
  const [fullName, setfullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  async function register() {
    const newUser = {
      fullName,
      username,
      email,
      password,
    };

    try {
      const response = await fetch("/api/v1/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.msg ?? "Hiba a regisztráció során!");
      }

      navigate("/bejelentkezes");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Hiba a regisztráció során!",
      );
    }
  }

  return (
    <>
      <div>
        <div className="navbar">
          <h1 className="cim">HiddenRiffsHu</h1>
          <h4 className="szlogen">Ahol a dalok felszínre törnek</h4>
          <h3 className="felirat">Regisztráció</h3>
        </div>
        <div className="loginreg_form">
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
          type="email"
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
      </div>
      <ToastContainer />
    </>
  );
}
