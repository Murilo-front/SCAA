export async function tarefaDelete(cardId: number) {
  try {
    const res = await fetch(`/tarefas/${cardId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const erro = await res.json();
      throw new Error(erro.message);
    }

    return;
  } catch (erro: any) {
    console.log("Erro ao excluir tarefa ", erro.message);
    return null;
  }
}
