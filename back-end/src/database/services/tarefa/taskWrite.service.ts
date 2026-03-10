import { Tarefa } from "../../models/tarefas.models";

class TaskWriteService {
  async create(data: {
    titulo: string;
    carga: string;
    data: string;
    tipo: string;
    descricao?: string;
    situacao: string;
    idAluno: number;
  }) {
    return await Tarefa.create(data);
  }

  async update(
    data: {
      titulo: string;
      carga: string;
      data: string;
      tipo: string;
      descricao: string;
    },
    id: number,
  ) {
    return await Tarefa.update(data, {
      where: { id },
    });
  }

  async updateSituacao(id: number, situacao: string) {
    return await Tarefa.update({ situacao }, { where: { id } });
  }

  async delete(id: number) {
    return await Tarefa.destroy({ where: { id } });
  }
}

export const taskWriteService = new TaskWriteService();
