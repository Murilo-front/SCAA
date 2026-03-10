import { DOM } from "../../../shared/dom";
import { recuperaPerfil } from "../../../shared/shared";
import { tarefasGet } from "../../../api/tarefas.get";
import { mostraTarefas } from "./user.gridTarefas";
import { deletarTarefa } from "./deleteTarefa";
import { altearSituacao } from "./situacaoTarefa";

export interface TarefasArray {
  titulo: string;
  situacao: string;
  id: number;
  carga: string;
}

(async () => {
  const params = new URLSearchParams(window.location.search);
  const situacao = params.get("situacao") as string;
  const perfil = recuperaPerfil() as string;
  let somaHoras: number = 0;

  const paramsGet = new URLSearchParams({
    perfil: perfil,
    situacao: situacao,
  });

  // Colore link selecionado
  DOM.headerLinks!.forEach((link) => {
    let textoLink = link.textContent as string;
    if (textoLink == situacao) {
      link.style.color = "#f07a43";
    }
  });

  if (perfil == "aluno") {
    DOM.addTarefaLink!.style.display = "flex";
    DOM.totalHoras!.style.display = "flex";
  } else {
    DOM.gridConteiner!.style.setProperty("--totalHours-size", "0rem");
  }

  // Recupera lista de tarefas
  const tarefasArray: TarefasArray[] | null = await tarefasGet(paramsGet);

  // faz soma das horas acumuladas e acrecenta
  if (perfil == "aluno") {
    tarefasArray!.forEach((tarefa) => {
      somaHoras += parseInt(tarefa.carga);
    });
    DOM.horasTotalNumber!.textContent = `${somaHoras}`;
  }

  // Mostra tarefas no DOM
  mostraTarefas(perfil, situacao, tarefasArray!);
})();

// Event listner para qualquer elemento dentro da grid
DOM.gridConteiner!.addEventListener("click", async (e) => {
  const target = e.target as HTMLElement;

  // Pega ação e o card do elemento clicado, caso exista
  const actionElement: HTMLElement | null = target.closest("[data-action]");
  const card = target.closest(".card") as HTMLDivElement;

  if (!card) {
    return;
  }

  const id: number = Number(card.dataset.id);

  // Clique no card
  if (!actionElement) {
    window.location.href = `/pages/tarefas.html?search=visualizar&id=${id}`;
    return;
  }

  const action = actionElement!.dataset.action;

  switch (action) {
    case "deletar":
      deletarTarefa(card, id);
      break;
    case "editar":
      window.location.href = `/pages/tarefas.html?search=editar&id=${id}`;
      break;
    case "Recusada":
      altearSituacao(id, action, card);
      break;
    case "Aprovada":
      altearSituacao(id, action, card);
      break;
  }
});
