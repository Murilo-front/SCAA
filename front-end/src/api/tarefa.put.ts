import { Tarefa } from "../shared/shared";
import { tarefaDialog } from "../modules/tarefas/interfaceTarefa/user.addTarefa";

export async function tarefaPut(
  tituloValor: string,
  cargaValor: string,
  dataValor: string,
  tipoValor: string,
  descricaoValor: string,
  cardId: number,
) {
  try {
    const res = await fetch(`/tarefas/${cardId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: tituloValor,
        carga: cargaValor,
        data: dataValor,
        tipo: tipoValor,
        descricao: descricaoValor,
      }),
    });
    if (!res.ok) {
      const erro = await res.json();
      throw new Error(erro.message);
    }

    // Formata DOM
    tarefaDialog();

    const tarefaAtualizada: Tarefa = await res.json();
    return tarefaAtualizada;
  } catch (erro: any) {
    console.log("Erro ao atualizar a tarefa");
    return null;
  }
}
