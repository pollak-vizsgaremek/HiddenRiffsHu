import { Sequelize } from "sequelize";

export const sequel = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3300),
    dialect: "mysql",
    //dialectOptions: {
    //  allowPublicKeyRetrieval: true,
    //},
  },
);
