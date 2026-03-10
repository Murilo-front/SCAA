import { Tarefa } from "../shared/shared";
import { tarefaDialog } from "../modules/tarefas/interfaceTarefa/user.addTarefa";

export async function tarefaPost(
  tituloValor: string,
  cargaValor: string,
  dataValor: string,
  tipoValor: string,
  descricaoValor?: string,
) {
  try {
    descricaoValor ? descricaoValor : "";
    const res = await fetch("/tarefas", {
      method: "POST",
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

    const tarefaInfo: Tarefa = await res.json();
    return tarefaInfo;
  } catch (erro: any) {
    console.log("Erro ao cadastrar tarefa");
    return null;
  }
}
