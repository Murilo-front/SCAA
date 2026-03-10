import { DOM } from "../../../shared/dom";
import { tarefaPatch } from "../../../api/tarefa.patch";

export async function altearSituacao(
  id: number,
  situacao: string,
  card: HTMLDivElement,
) {
  DOM.dialog!.style.display = "block";
  DOM.body!.style.setProperty("--display_after_body", "flex");
  DOM.confirmButton!.focus();
  DOM.atualizarMsg!.style.display = "flex";
  DOM.deleteMsg!.style.display = "none";

  DOM.confirmButton!.addEventListener("click", async () => {
    await tarefaPatch(id, situacao);
    card.style.display = "none";
    DOM.dialog!.style.display = "none";
    DOM.body!.style.removeProperty("--display_after_body");
    DOM.atualizarMsg!.style.display = "none";
    DOM.deleteMsg!.style.display = "flex";
  });

  DOM.cancelButton!.addEventListener("click", () => {
    DOM.dialog!.style.display = "none";
    DOM.body!.style.removeProperty("--display_after_body");
    DOM.atualizarMsg!.style.display = "none";
    DOM.deleteMsg!.style.display = "flex";
  });
}
