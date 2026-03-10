import { DOM } from "../../../shared/dom";

export async function tarefaDialog() {
  DOM.dialog!.style.display = "block";
  DOM.fecharDialogBtn!.focus();
  DOM.body!.style.setProperty("--display_after_body", "flex");

  // Desabilita o botões e links, assim como os inputs
  DOM.addTarefaBtn!.disabled = true;
  DOM.reafazerBtn!.disabled = true;
  DOM.inputs.forEach((input) => {
    input.disabled = true;
  });
  DOM.textDescricao!.disabled = true;
  DOM.select!.disabled = true;

  // Cria event listner de click para o botão de fechar o dialog
  DOM.fecharDialogBtn!.addEventListener(
    "click",
    (): void => {
      // Remove todas as propriedades e formatações acrescentadas
      DOM.dialog!.style.display = "none";
      DOM.body!.style.removeProperty("--display_after_body");
      // Abilita novamente os botões e os inputs
      DOM.inputs!.forEach((input) => {
        input.disabled = false;
      });

      DOM.addTarefaBtn!.disabled = false;
      DOM.reafazerBtn!.disabled = false;
      DOM.textDescricao!.disabled = false;
      DOM.select!.disabled = false;
      DOM.tarefaTitulo!.focus();
    },
    { once: true },
  );
  return null;
}

export function refazerBtn() {
  DOM.reafazerBtn!.addEventListener("click", (e) => {
    DOM.tarefaTitulo!.value = "";
    DOM.tarefaCarga!.value = "";
    DOM.tarefaData!.value = "";
    DOM.select!.value = "";
    DOM.textDescricao!.value = "";
    DOM.tarefaTitulo!.focus();
  });
}
