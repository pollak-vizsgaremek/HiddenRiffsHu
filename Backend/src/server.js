import express from "express";
import "dotenv/config";
import bcrypt from "bcrypt";
import { Op } from "sequelize";

import { sequel } from "./utils/database.js";
import { User } from "./models/Felhasznalo.model.js";
import { Mufaj } from "./models/Mufaj.model.js";
import { Bandak } from "./models/Bandak.model.js";
import { Zene } from "./models/Zene.model.js";
import { Album } from "./models/Album.model.js";
import { Felvett_Zene } from "./models/Felvett_Zenek.model.js";

Felvett_Zene.belongsTo(Zene, { foreignKey: "zeneId" });
Zene.hasMany(Felvett_Zene, { foreignKey: "zeneId" });
Zene.belongsTo(Album, { foreignKey: "albumId" });
Zene.belongsTo(Mufaj, { foreignKey: "mufajId" });
Album.hasMany(Zene, { foreignKey: "albumId" });
Album.belongsTo(Bandak, { foreignKey: "bandaId" });
Album.belongsTo(Mufaj, { foreignKey: "mufajId" });
Bandak.belongsTo(Mufaj, { foreignKey: "mufajId" });
Bandak.hasMany(Album, { foreignKey: "bandaId" });
Mufaj.hasMany(Album, { foreignKey: "mufajId" });
Mufaj.hasMany(Zene, { foreignKey: "mufajId" });
Mufaj.hasMany(Bandak, { foreignKey: "mufajId" });

const app = express();
app.use(express.json());

app.listen(3300, () => {
   try {
    sequel.sync({ alter: true });
  } catch (error) {
    console.log(error);
  }
});


app.get("/users", async (req, res) => {
  const data = await User.findAll();
  res.json(data);
});

app.get("/mufajok", async (req, res) => {
  const data = await Mufaj.findAll();
  res.json(data);
});

app.get("/bandak", async (req, res) => {
  const data = await Bandak.findAll();
  res.json(data);
});

app.get("/albumok", async (req, res) => {
  const data = await Album.findAll();
  res.json(data);
});

app.get("/zenek", async (req, res) => {
  const data = await Zene.findAll();
  res.json(data);
});

//TODO: Zene hozzáadás
app.post("/zene_felvetel", async (req, res) => {
  const { cim, mufajId, bandaId, albumId } = req.body;

  if (!cim || !mufajId || !bandaId || !albumId) {
    return res.status(500).json({ error: "Hiányzó adatok!" });
  }

  await Zene.create({
    cim,
    mufajId,
    bandaId,
    albumId,
  });

  res.status(201).json({ msg: "Sikeres hozzáadás!" });
});

app.post("/users", async (req, res) => {
    try {
      const { username, fullName, email, password } = req.body;

      if (!username || !email || !password) {
        return res.status(400).json({
          error: "Hiányzó kötelező adatok!",
        });
      }

      const passwordHash = await bcrypt.hash(password, 12);
      const user = await User.create({
        username,
        fullName,
        email,
        password: passwordHash,
      });

      res.status(201).json({
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Sikertelen regisztráció!" });
    }
  });

app.post("/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          error: "Hiányzó bejelentkezési adatok!",
        });
      }

      const user = await User.findOne({ where: { username } });
      if (!user) {
        return res.status(401).json({
          error: "Hibás felhasználónév vagy jelszó!",
        });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({
          error: "Hibás felhasználónév vagy jelszó!",
        });
      }

      res.json({
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Sikertelen bejelentkezés!" });
    }
  });