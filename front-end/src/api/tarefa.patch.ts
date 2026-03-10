import { Tarefa } from "../shared/shared";

export async function tarefaPatch(cardId: number, situacao: string) {
  try {
    const res = await fetch(`/tarefas/${cardId}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify({
        ["situacao"]: situacao,
      }),
    });

    if (!res.ok) {
      const erro = await res.json();
      throw new Error(erro.message);
    }

    const tarefaAtualizada: Tarefa = await res.json();
    return tarefaAtualizada;
  } catch (erro: any) {
    console.log("Erro ao atualizar a situação");
    return null;
  }
}
