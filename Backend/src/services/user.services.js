import { User } from "../models/Felhasznalo.model.js";
import { encrypt, passwordCompare } from "../utils/passwordEncrypt.js";

// Never send the password hash back to the client
function toPublicUser(user) {
  const { password, ...rest } = user.get({ plain: true });
  return rest;
}

export async function getById(id) {
  return await User.findByPk(id, {
    attributes: { exclude: ["password"] },
  });
}

export async function create(username, fullName, password, email) {
  const user = await User.create({
    username,
    fullName,
    password: encrypt(password),
    email,
  });

  return toPublicUser(user);
}

export async function update(fullName, password, id) {
  const user = await User.findByPk(id);

  if (!user) {
    return { msg: "A felhasználó nem található!", status: 404 };
  }

  if (fullName) user.set("fullName", fullName);
  if (password) user.set("password", encrypt(password));
  await user.save();

  return { msg: "Sikeres módosítás!", status: 200, user: toPublicUser(user) };
}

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
    status: 200,
    user: toPublicUser(user),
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

  try {
    const result = await User.create({
      username,
      password: encrypt(password),
      fullName,
      email,
    });

    return {
      msg: "Sikeres regisztráció!",
      status: 201,
      user: toPublicUser(result),
    };
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return {
        msg: error.errors.map((e) => e.message).join(", "),
        status: 400,
      };
    }
    throw error;
  }
}
