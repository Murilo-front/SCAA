import { novaTarefa } from "./addTarefa";
import { verTarefa } from "./viewTarefa";
import { editarTarefa } from "./editTarefa";

(async () => {
  const params = new URLSearchParams(window.location.search);
  const search = params.get("search") as string;

  switch (search) {
    case "nova":
      novaTarefa();
      break;
    case "visualizar":
      verTarefa();
      break;
    case "editar":
      editarTarefa();
      break;
  }
})();
