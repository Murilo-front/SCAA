import { DOM } from "../../../shared/dom";
import { Tarefa } from "../../../shared/shared";
import { TarefasArray } from "./gridTarefas";

export function HTMLmodelCoordenador(
  tarefa: TarefasArray | Tarefa,
  situacao: string,
) {
  if (situacao === "Pendentes") {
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
    return;
  } else {
    const HTMLModelo = `
            <div class="card ${tarefa.situacao}" data-id="${tarefa.id}">
                <h1>${tarefa.titulo}</h1>
            </div>
            `;
    DOM.gridConteiner!.innerHTML += HTMLModelo;
    return;
  }
}

export function HTMLmodelAluno(situacao: string, tarefa: TarefasArray) {
  if (situacao === "Pendentes") {
    const HTMLModelo = `
                <div class="card ${tarefa.situacao}" data-id="${tarefa.id}" data-carga="${tarefa.carga}">
                    <h1>${tarefa.titulo}</h1>
                    <div class="tarefaEdit">
                      <img src="../icomoon/SVG/bin.svg" alt="trashIcon" data-action="deletar"/>
                      <img src="../icomoon/SVG/pen.svg" alt="penIcon" data-action="editar"/>
                    </div>
                </div>`;
    DOM.gridConteiner!.innerHTML += HTMLModelo;
    return;
  } else {
    const HTMLModelo = `
                <div class="card ${tarefa.situacao}" data-id="${tarefa.id}">
                    <h1>${tarefa.titulo}</h1>
                </div>`;
    DOM.gridConteiner!.innerHTML += HTMLModelo;
    return;
  }
}
