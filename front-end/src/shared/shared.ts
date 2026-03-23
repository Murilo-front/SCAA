import { DOM } from "./dom.js";
import { socketEvents } from "./socket/socketEvents.js";

export interface Usuario {
  id: number;
  nome: string;
  senha: string;
  email?: string;
  perfil?: string;
}

export interface Tarefa {
  id: number;
  titulo: string;
  carga: string;
  data: string;
  tipo: string;
  descricao?: string;
  situacao: string;
}

// Funução com eventos do Socket.io
socketEvents();

// Cria event listner de input para inpedir que o usuário coloque espaço em qualquer input
export function removeEspaco() {
  DOM.inputs?.forEach((input) => {
    input.addEventListener("input", (e) => {
      let valorDigitado = (e.target as HTMLInputElement).value;
      let achaEspaco = valorDigitado.indexOf(" ");
      if (achaEspaco >= 0) {
        input.value = valorDigitado.replace(" ", "");
      }
    });
  });
}

export function salvaPerfil(perfil: string) {
  sessionStorage.setItem("loginPerfil", perfil);
  return null;
}

export function recuperaPerfil() {
  const loginPerfil: string | null = sessionStorage.getItem("loginPerfil");
  return loginPerfil;
}

export function excluiPerfil() {
  sessionStorage.removeItem("loginPerfil");
  return;
}
