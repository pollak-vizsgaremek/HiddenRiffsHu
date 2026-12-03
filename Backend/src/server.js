import express from "express";
import "dotenv/config";
import bcrypt from "bcrypt";
import { encrypt, passwordCompare } from "./utils/passwordEncrypt.js";

import { sequel } from "./utils/database.js";
import { User } from "./models/Felhasznalo.model.js";
import { Mufaj } from "./models/Mufaj.model.js";
import { Bandak } from "./models/Bandak.model.js";
import { Zene } from "./models/Zene.model.js";
import { Album } from "./models/Album.model.js";
import { Felvett_Zene } from "./models/Felvett_Zenek.model.js";
import { authRouter } from "./controller/auth.router.js";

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

app.use("/api/v1/auth", authRouter);

const PORT = Number(process.env.PORT || 3300);

async function start() {
  try {
    await sequel.authenticate();
    await sequel.sync({ alter: true });
    console.log("Adatbázis kapcsolat rendben.");

    app.listen(PORT, () => {
      console.log(`Elindult! http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Nem sikerült csatlakozni az adatbázishoz:", error.message);
    process.exit(1);
  }
}

start();
