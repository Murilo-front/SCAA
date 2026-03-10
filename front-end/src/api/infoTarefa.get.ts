import { Tarefa } from "../shared/shared";

export async function infoTarefaGet(id: number) {
  try {
    const res = await fetch(`/tarefas/${id}`);
    if (!res.ok) {
      const erro = await res.json();
      throw new Error(erro.message);
    }

    const infoTarefa = await res.json();
    return infoTarefa;
  } catch (erro: any) {
    console.log("Erro ao carregar a tarefa");
    return null;
  }
}
