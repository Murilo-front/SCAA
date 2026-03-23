import { DataTypes, Model } from "sequelize";
import { tarefasSequelize } from "../tarefas.db";

export class Tarefa extends Model {
  declare id: number;
  declare titulo: string;
  declare carga: string;
  declare data: string;
  declare tipo: string;
  declare descricao?: string;
  declare situacao: string;
  declare idAluno: number;
}

Tarefa.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: DataTypes.STRING,
    carga: DataTypes.STRING,
    data: DataTypes.STRING,
    tipo: DataTypes.STRING,
    descricao: DataTypes.STRING,
    situacao: DataTypes.STRING,
    idAluno: DataTypes.NUMBER,
  },
  {
    sequelize: tarefasSequelize,
    tableName: "tarefas",
  },
);
