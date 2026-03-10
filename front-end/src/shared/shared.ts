import { DOM } from "./dom.js";

export interface Usuario {
  id: number;
  nome: string;
  senha: string;
  email?: string;
  perfil?: string;
}

export interface Tarefa {
  titulo: string;
  carga: string;
  data: string;
  tipo: string;
  descricao?: string;
}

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
  localStorage.setItem("loginPerfil", perfil);
  return null;
}

export function recuperaPerfil() {
  const loginPerfil: string | null = localStorage.getItem("loginPerfil");
  return loginPerfil;
}
