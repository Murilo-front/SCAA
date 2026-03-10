import { Sequelize } from "sequelize";

export const tarefasSequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./data/tarefas.db",
});
