import { taskWriteService } from "../../database/services/tarefa/taskWrite.service";
import { taskReadService } from "../../database/services/tarefa/taskRead.service";
import { AppError } from "../../erros/AppError";

export interface Tarefa {
  titulo: string;
  carga: string;
  data: string;
  tipo: string;
  descricao?: string;
  situacao: string;
  idAluno: number;
}

export interface TarefasArray {
  titulo: string;
  situacao: string;
  id: number;
  carga: string;
}

export class NewTask {
  constructor(
    private titulo: string,
    private carga: string,
    private data: string,
    private tipo: string,
    private descricao: string,
    private situacao: string,
    private idAluno: number,
  ) {}

  get getTask() {
    return {
      titulo: this.titulo,
      carga: this.carga,
      data: this.data,
      tipo: this.tipo,
      descricao: this.descricao,
      situacao: this.situacao,
      idAluno: this.idAluno,
    };
  }
}

// Method POST
export async function criaTarefa(
  tituloValor: string,
  cargaValor: string,
  dataValor: string,
  tipoValor: string,
  descricaoValor: string,
  idAluno: number,
) {
  try {
    const situacao = "Pendente";
    const tarefa = new NewTask(
      tituloValor,
      cargaValor,
      dataValor,
      tipoValor,
      descricaoValor,
      situacao,
      idAluno,
    );
    const Novatarefa: Tarefa = tarefa.getTask;

    const tarefaInfo = await taskWriteService.create(Novatarefa);

    return tarefaInfo;
  } catch (erro) {
    throw new AppError("Erro ao cadastrar atividade", 409);
  }
}

export async function recuperaTarefas(situacao: string, idAluno?: number) {
  situacao = situacao.slice(0, -1);
  if (idAluno) {
    const tarefasAluno: TarefasArray[] | [] = await taskReadService.getById(
      idAluno,
      situacao,
    );

    if (!tarefasAluno.length) {
      throw new AppError("Tarefas não encontradas", 409);
    }

    return tarefasAluno;
  } else {
    const tarefasCoordenador: TarefasArray[] | [] =
      await taskReadService.getAll(situacao);
    if (!tarefasCoordenador.length) {
      throw new AppError("Tarefas não encontradas", 409);
    }
    return tarefasCoordenador;
  }
}

export async function infoTarefa(id: number) {
  const tarefaInfo: Tarefa | null = await taskReadService.getTarefa(id);

  if (tarefaInfo == null) {
    throw new AppError("Tarefa não encontrada", 404);
  }

  return tarefaInfo;
}

export async function atualizaTarefa(
  titulo: string,
  carga: string,
  data: string,
  tipo: string,
  descricao: string,
  id: number,
) {
  const [linhasAtualizadas] = await taskWriteService.update(
    { titulo, carga, data, tipo, descricao },
    id,
  );

  if (linhasAtualizadas <= 0) {
    throw new AppError("Tarefa não encontrada", 404);
  }

  return await taskReadService.getTarefa(id);
}

export async function deletaTarefa(id: number) {
  const linhasDeletadas = await taskWriteService.delete(id);

  if (linhasDeletadas <= 0) {
    throw new AppError("Tarefa não encontrada", 404);
  }

  return;
}

export async function atualizaSituacao(id: number, situacao: string) {
  const [linhasAtualizadas] = await taskWriteService.updateSituacao(
    id,
    situacao,
  );

  if (linhasAtualizadas <= 0) {
    throw new AppError("Tarefa não encontrada", 404);
  }

  return await taskReadService.getTarefa(id);
}
