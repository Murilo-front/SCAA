import { TarefasArray } from "./gridTarefas";
import { HTMLmodelCoordenador, HTMLmodelAluno } from "./user.HTMLmodels";
import { recuperaPerfil } from "../../../shared/shared";

export function mostraTarefas(
  perfil: string,
  situacao: string,
  tarefasArray: TarefasArray[],
) {
  switch (perfil) {
    case "aluno":
      HTMLAluno(situacao, tarefasArray);
      break;
    case "coordenador":
      HTMLCoordenador(situacao, tarefasArray);
      break;
  }
}

// Cria modelo HTML para aluno e coordenadores
function HTMLAluno(situacao: string, tarefasArray: TarefasArray[]) {
  tarefasArray.forEach((tarefa) => {
    HTMLmodelAluno(situacao, tarefa);
  });
}

function HTMLCoordenador(situacao: string, tarefasArray: TarefasArray[]) {
  tarefasArray.forEach((tarefa) => {
    HTMLmodelCoordenador(tarefa, situacao);
  });
}

export function somaCarga() {
  console.log("executou");
  const perfil = recuperaPerfil() as string;
  if (perfil == "aluno") {
    const cards = document.querySelector(".gridContainer")!.children;
    const horasTotal: HTMLDivElement =
      document.querySelector("#horasTotalNumber")!;
    if (cards.length) {
      let somaHoras: number = 0;
      for (const card of cards) {
        const carga = (card as HTMLDivElement).dataset.carga;
        somaHoras = somaHoras + parseInt(carga as string);
      }
      horasTotal.innerHTML = `${somaHoras}`;
      return;
    } else {
      horasTotal.innerHTML = "0";
      return;
    }
  }
}
