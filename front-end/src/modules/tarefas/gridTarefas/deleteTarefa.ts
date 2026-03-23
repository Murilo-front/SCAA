import { DOM } from "../../../shared/dom";
import { tarefaDelete } from "../../../api/tarefa.delete";
import { somaCarga } from "./user.gridTarefas";

export async function deletarTarefa(card: HTMLDivElement, cardId: number) {
  DOM.dialog!.style.display = "block";
  DOM.body!.style.setProperty("--display_after_body", "flex");
  DOM.confirmButton!.focus();

  DOM.confirmButton!.addEventListener(
    "click",
    async () => {
      await tarefaDelete(cardId);

      card.remove();

      DOM.dialog!.style.display = "none";
      DOM.body!.style.removeProperty("--display_after_body");
      somaCarga();
    },
    { once: true },
  );

  DOM.cancelButton!.addEventListener(
    "click",
    () => {
      DOM.dialog!.style.display = "none";
      DOM.body!.style.removeProperty("--display_after_body");
    },
    { once: true },
  );
}
