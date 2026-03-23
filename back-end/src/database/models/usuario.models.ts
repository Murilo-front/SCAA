import { DataTypes, Model } from "sequelize";
import { usuarioSequelize } from "../usuarios.db";

export class User extends Model {
  declare id: number;
  declare nome: string;
  declare senha: string;
  declare email: string;
  declare perfil: string;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    nome: DataTypes.STRING,
    senha: DataTypes.STRING,
    email: DataTypes.STRING,
    perfil: DataTypes.STRING,
  },
  {
    sequelize: usuarioSequelize,
    tableName: "usuarios",
  },
);
