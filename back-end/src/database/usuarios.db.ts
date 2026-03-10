import { Sequelize } from "sequelize";

export const usuarioSequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./data/usuarios.db",
});
