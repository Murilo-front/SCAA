import { TarefasArray } from "../modules/tarefas/gridTarefas/gridTarefas";

export async function tarefasGet(params: URLSearchParams) {
  try {
    const res = await fetch(`/tarefas/search?${params.toString()}`);
    if (!res.ok) {
      const erro = await res.json();
      throw new Error(erro.message);
    }

    const tarefasArray: TarefasArray[] = await res.json();
    return tarefasArray;
  } catch (erro: any) {
    console.log("Erro ao carregar as tarefas");
    return null;
  }
}
