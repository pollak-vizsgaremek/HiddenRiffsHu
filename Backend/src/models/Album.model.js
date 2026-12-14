import { sequel } from "../utils/database.js";
import { DataTypes } from "sequelize";

export const Album = sequel.define(
  "Album",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bandaId: {
      type: DataTypes.INTEGER,
    },
    mufajId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "Album",
    timeStamps: false,
  },
);
