import { TarefasArray } from "./gridTarefas";
import { DOM } from "../../../shared/dom";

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
  if (situacao == "Pendentes") {
    tarefasArray.forEach((tarefa) => {
      const HTMLModelo = `
                <div class="card ${tarefa.situacao}" data-id="${tarefa.id}">
                    <h1>${tarefa.titulo}</h1>
                    <div class="tarefaEdit">
                      <img src="../icomoon/SVG/bin.svg" alt="trashIcon" data-action="deletar"/>
                      <img src="../icomoon/SVG/pen.svg" alt="penIcon" data-action="editar"/>
                    </div>
                </div>`;
      DOM.gridConteiner!.innerHTML += HTMLModelo;
    });
  } else {
    tarefasArray.forEach((tarefa) => {
      const HTMLModelo = `
                <div class="card ${tarefa.situacao}" data-id="${tarefa.id}">
                    <h1>${tarefa.titulo}</h1>
                </div>`;
      DOM.gridConteiner!.innerHTML += HTMLModelo;
    });
  }
}

function HTMLCoordenador(situacao: string, tarefasArray: TarefasArray[]) {
  if (situacao == "Pendentes") {
    tarefasArray.forEach((tarefa) => {
      const HTMLModelo = `
            <div class="card ${tarefa.situacao}" data-id="${tarefa.id}">
                <h1>${tarefa.titulo}</h1>
                <div class="tarefaIcons">
                    <img src="../icomoon/SVG/cross.svg" alt="crossIcon" data-action="Recusada"/>
                    <img src="../icomoon/SVG/checkmark.svg" alt="checkIcon" data-action="Aprovada"/>
                </div>
            </div>
            `;
      DOM.gridConteiner!.innerHTML += HTMLModelo;
    });
  } else {
    tarefasArray.forEach((tarefa) => {
      const HTMLModelo = `
            <div class="card ${tarefa.situacao}" data-id="${tarefa.id}">
                <h1>${tarefa.titulo}</h1>
            </div>
            `;
      DOM.gridConteiner!.innerHTML += HTMLModelo;
    });
  }
}
