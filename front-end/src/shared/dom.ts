export const DOM = {
  usuarioNome: document.getElementById("input-nome") as HTMLInputElement | null,
  usuarioSenha: document.getElementById(
    "input-senha",
  ) as HTMLInputElement | null,
  usuarioEmail: document.getElementById(
    "input-email",
  ) as HTMLInputElement | null,
  select: document.getElementById("select") as HTMLSelectElement | null,
  tarefaTitulo: document.getElementById(
    "input-titulo",
  ) as HTMLInputElement | null,
  tarefaCarga: document.getElementById(
    "input-carga",
  ) as HTMLInputElement | null,
  tarefaData: document.getElementById("input-data") as HTMLInputElement | null,
  textDescricao: document.getElementById(
    "text-descricao",
  ) as HTMLTextAreaElement | null,
  formBtns: document.querySelector(".footer-form") as HTMLDivElement | null,
  enviarBtn: document.getElementById("enviarBtn") as HTMLElement | null,
  atualizarBtn: document.getElementById("atualizarBtn") as HTMLElement | null,
  inputs: document.querySelectorAll<HTMLInputElement>("input"),
  headerLinks: document.querySelectorAll<HTMLLinkElement>(".header-links"),
  addTarefaLink: document.querySelector(
    ".addTarefaLink",
  ) as HTMLLinkElement | null,
  logoutLink: document.querySelector(".logout") as HTMLLinkElement,
  container: document.querySelector(".container") as HTMLDivElement | null,
  gridConteiner: document.querySelector(
    ".gridContainer",
  ) as HTMLDivElement | null,
  totalHoras: document.getElementById("totalHoras") as HTMLDivElement | null,
  horasTotalNumber: document.getElementById(
    "horasTotalNumber",
  ) as HTMLTitleElement | null,
  fecharDialogBtn: document.getElementById(
    "fechar-dialog",
  ) as HTMLButtonElement | null,
  dialog: document.getElementById("dialog") as HTMLDialogElement | null,
  body: document.querySelector("body") as HTMLBodyElement | null,
  cadastroBtn: document.getElementById(
    "cadastroBtn",
  ) as HTMLButtonElement | null,
  loguinBtn: document.getElementById("loguinBtn") as HTMLButtonElement | null,
  cadastroForm: document.getElementById(
    "cadastroForm",
  ) as HTMLFormElement | null,
  loguinForm: document.getElementById("loguinForm") as HTMLFormElement | null,
  addTarefaForm: document.getElementById(
    "addTarefaForm",
  ) as HTMLFormElement | null,
  addTarefaBtn: document.getElementById(
    "addTarefaBtn",
  ) as HTMLButtonElement | null,
  reafazerBtn: document.getElementById(
    "refazerBtn",
  ) as HTMLButtonElement | null,

  // --- Dialogs bottons
  confirmButton: document.getElementById(
    "confirm-dialog-button",
  ) as HTMLButtonElement | null,
  cancelButton: document.getElementById(
    "cancel-dialog-button",
  ) as HTMLButtonElement | null,
  confirmDialog: document.getElementById(
    "confirm-dialog",
  ) as HTMLDialogElement | null,
  editIcons: document.querySelectorAll<HTMLImageElement>(
    "img[alt='pencil icon']",
  ),
  confirmMsg: document.getElementById(
    "confirm-dialog-msg",
  ) as HTMLParagraphElement | null,
  deleteMsg: document.getElementById(
    "delete-dialog-msg",
  ) as HTMLParagraphElement | null,
  enviarMsg: document.getElementById(
    "enviarMsg",
  ) as HTMLParagraphElement | null,
  atualizarMsg: document.getElementById(
    "atualizarMsg",
  ) as HTMLParagraphElement | null,
  // ---
};
