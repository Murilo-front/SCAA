import { DOM } from "../../shared/dom.js";
import { removeEspaco } from "../../shared/shared.js";
import { cadastroPost } from "../../api/cadastro.post.js";

removeEspaco();

DOM.cadastroForm!.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nomeValor: string = DOM.usuarioNome!.value;
  const emailValor: string = DOM.usuarioEmail!.value;
  const senhaValor: string = DOM.usuarioSenha!.value;
  const perfilValor: string = DOM.select!.value;

  // Requisição pelo metodo POST
  await cadastroPost(nomeValor, senhaValor, emailValor, perfilValor);

  DOM.usuarioNome!.value = "";
  DOM.usuarioEmail!.value = "";
  DOM.usuarioSenha!.value = "";
  DOM.select!.value = "";
  DOM.usuarioNome!.focus();
});
