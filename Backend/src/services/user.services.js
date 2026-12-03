import { User } from "../models/Felhasznalo.model.js";
import { encrypt, passwordCompare } from "../utils/passwordEncrypt.js";

export async function login(username, password) {
  const user = await User.findOne({
    where: { username },
  });

  if (!user || !passwordCompare(password, user.get("password"))) {
    return {
      msg: "Hibás felhasználónév vagy jelszó!",
      status: 401,
    };
  }

  return {
    msg: "Sikeres bejelentkezés!",
    status: 201,
  };
}

export async function register(user) {
  const { username, password, fullName, email } = user ?? {};

  if (!username || !password || !email) {
    return {
      msg: "A felhasználónév, jelszó és email kötelezőek!",
      status: 400,
    };
  }

  const existing = await User.findOne({ where: { username } });
  if (existing) {
    return {
      msg: "Ez a felhasználónév már foglalt!",
      status: 409,
    };
  }
  const result = await User.create({
    username,
    password: encrypt(password),
    fullName,
    email,
  });

  return {
    msg: "Sikeres regisztráció!",
    status: 201,
  };
}
