import { DOM } from "../../../shared/dom";
import { tarefaPost } from "../../../api/tarefa.post";
import { refazerBtn } from "./user.addTarefa";
import { recuperaPerfil } from "../../../shared/shared";

export async function novaTarefa() {
  const perfil = recuperaPerfil();
  if (perfil == "aluno") {
    DOM.addTarefaLink!.style.display = "flex";
  }
  DOM.addTarefaLink!.style.color = "#f07a43";

  DOM.formBtns!.style.display = "flex";

  refazerBtn();

  DOM.addTarefaForm!.addEventListener("submit", async (e) => {
    e.preventDefault();
    const tituloValor = DOM.tarefaTitulo!.value;
    const cargaValor = DOM.tarefaCarga!.value;
    const dataValor = DOM.tarefaData!.value;
    const tipoValor = DOM.select!.value;
    const descricaoValor = DOM.textDescricao!.value;

    await tarefaPost(
      tituloValor,
      cargaValor,
      dataValor,
      tipoValor,
      descricaoValor,
    );

    DOM.tarefaTitulo!.value = "";
    DOM.tarefaCarga!.value = "";
    DOM.tarefaData!.value = "";
    DOM.select!.value = "";
    DOM.textDescricao!.value = "";
    DOM.tarefaTitulo!.focus();
  });
}
