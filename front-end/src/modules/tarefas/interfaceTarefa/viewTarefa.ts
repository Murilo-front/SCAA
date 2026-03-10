import { DOM } from "../../../shared/dom";
import { recuperaPerfil } from "../../../shared/shared";
import { adicionaDados } from "./user.completeData";

export function verTarefa() {
  const perfil = recuperaPerfil();
  if (perfil == "aluno") {
    DOM.addTarefaLink!.style.display = "flex";
  }

  DOM.inputs.forEach((input) => {
    input.disabled = true;
  });
  DOM.textDescricao!.disabled = true;
  DOM.select!.disabled = true;

  adicionaDados();
}
