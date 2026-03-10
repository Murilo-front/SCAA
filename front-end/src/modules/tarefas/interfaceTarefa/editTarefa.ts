import { DOM } from "../../../shared/dom";
import { adicionaDados } from "./user.completeData";
import { refazerBtn } from "./user.addTarefa";
import { tarefaPut } from "../../../api/tarefa.put";

export async function editarTarefa() {
  DOM.addTarefaLink!.style.display = "flex";

  DOM.formBtns!.style.display = "flex";
  DOM.enviarBtn!.style.display = "none";
  DOM.atualizarBtn!.style.display = "flex";
  DOM.enviarMsg!.style.display = "none";
  DOM.atualizarMsg!.style.display = "flex";

  const params = new URLSearchParams(window.location.search);
  const cardId: number = parseInt(params.get("id") as string);

  refazerBtn();
  adicionaDados();

  DOM.addTarefaForm!.addEventListener("submit", async (e) => {
    e.preventDefault();
    const tituloValor = DOM.tarefaTitulo!.value;
    const cargaValor = DOM.tarefaCarga!.value;
    const dataValor = DOM.tarefaData!.value;
    const tipoValor = DOM.select!.value;
    const descricaoValor = DOM.textDescricao!.value;

    await tarefaPut(
      tituloValor,
      cargaValor,
      dataValor,
      tipoValor,
      descricaoValor,
      cardId,
    );
  });
}
