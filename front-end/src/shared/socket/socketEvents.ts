import { socket } from "./socketInit";
import { HTMLmodelCoordenador } from "../../modules/tarefas/gridTarefas/user.HTMLmodels";
import { recuperaPerfil, Tarefa } from "../shared";
import { somaCarga } from "../../modules/tarefas/gridTarefas/user.gridTarefas";

export function socketEvents() {
  socket.on("nova_tarefa", (tarefa: Tarefa) => {
    const perfil: string = recuperaPerfil()!;
    if (perfil == "coordenador") {
      HTMLmodelCoordenador(tarefa, "Pendentes");
    }
  });

  socket.on("tarefa_deletada", (id: number) => {
    const perfil: string = recuperaPerfil()!;
    if (perfil == "coordenador") {
      document.querySelector(`[data-id="${id}"]`)!.remove();
    }
  });

  socket.on("tarefa_atualizada", ({ id, titulo }) => {
    const perfil: string = recuperaPerfil()!;
    if (perfil == "coordenador") {
      const titleCard = document.querySelector(`[data-id="${id}"] h1`)!;
      titleCard.innerHTML = `${titulo}`;
    }
  });

  socket.on("tarefa_situacao", (id) => {
    const perfil: string = recuperaPerfil()!;
    if (perfil == "aluno") {
      const card = document.querySelector(`[data-id="${id}"]`);
      card && card.remove();
      somaCarga();
    }
  });
}
