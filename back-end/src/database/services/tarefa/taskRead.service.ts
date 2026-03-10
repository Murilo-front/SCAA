import { Tarefa } from "../../models/tarefas.models";

class TaskReadService {
  async getAll(situacao: string) {
    return await Tarefa.findAll({
      where: { situacao },
      attributes: ["titulo", "situacao", "id", "carga"],
      raw: true,
    });
  }

  async getById(idAluno: number, situacao: string) {
    return await Tarefa.findAll({
      where: { idAluno, situacao },
      attributes: ["titulo", "situacao", "id", "carga"],
      raw: true,
    });
  }

  async getTarefa(id: number) {
    return await Tarefa.findByPk(id, { raw: true });
  }
}

export const taskReadService = new TaskReadService();
