import { DOM } from "../../../shared/dom";
import { Tarefa } from "../../../shared/shared";
import { infoTarefaGet } from "../../../api/infoTarefa.get";

export async function adicionaDados() {
  const params = new URLSearchParams(window.location.search);
  const cardId: number = parseInt(params.get("id") as string);

  const tarefaInfo = (await infoTarefaGet(cardId)) as Tarefa;

  DOM.tarefaTitulo!.value = tarefaInfo.titulo;
  DOM.tarefaCarga!.value = tarefaInfo.carga;
  DOM.tarefaData!.value = tarefaInfo.data;
  DOM.textDescricao!.value = tarefaInfo.descricao as string;
  DOM.select!.value = tarefaInfo.tipo;
}
