import { DataTypes, Model } from "sequelize";
import { tarefasSequelize } from "../tarefas.db";

export class Tarefa extends Model {
  id!: number;
  titulo!: string;
  carga!: string;
  data!: string;
  tipo!: string;
  descricao?: string;
  situacao!: string;
  idAluno!: number;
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
