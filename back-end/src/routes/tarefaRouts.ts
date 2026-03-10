import express from "express";
import {
  criaTarefa,
  recuperaTarefas,
  infoTarefa,
  atualizaTarefa,
  deletaTarefa,
  atualizaSituacao,
} from "../controllers/tarefas/tarefasController";
import { Tarefa, TarefasArray } from "../controllers/tarefas/tarefasController";

const tarefaRouts = express.Router();

tarefaRouts.post("/", async (req, res, next) => {
  try {
    const { titulo, carga, data, tipo, descricao } = req.body;
    const idAluno: number | undefined = req.session.userId;
    const tarefa = await criaTarefa(
      titulo,
      carga,
      data,
      tipo,
      descricao,
      idAluno!,
    );

    res.status(201).json(tarefa);
  } catch (error) {
    next(error);
  }
});

tarefaRouts.get("/search", async (req, res, next) => {
  try {
    const [perfil, situacao] = [req.query.perfil, req.query.situacao];
    if (perfil == "aluno") {
      const idAluno = req.session.userId as number;
      const arrayTarefas: TarefasArray[] = await recuperaTarefas(
        situacao as string,
        idAluno,
      );
      res.status(201).json(arrayTarefas);
    } else if (perfil == "coordenador") {
      const arrayTarefas: TarefasArray[] = await recuperaTarefas(
        situacao as string,
      );
      res.status(201).json(arrayTarefas);
    }
  } catch (error) {
    next(error);
  }
});

tarefaRouts.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const tarefa: Tarefa = await infoTarefa(parseInt(id));
    res.status(201).json(tarefa);
  } catch (error) {
    next(error);
  }
});

tarefaRouts.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { titulo, carga, data, tipo, descricao } = req.body;

    const tarefaAtualizada = await atualizaTarefa(
      titulo,
      carga,
      data,
      tipo,
      descricao,
      parseInt(id),
    );

    res.status(201).json(tarefaAtualizada);
  } catch (error) {
    next(error);
  }
});

tarefaRouts.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    await deletaTarefa(parseInt(id));

    res.status(200).json("Tarefa deletada");
  } catch (error) {
    next(error);
  }
});

tarefaRouts.patch("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { situacao } = req.body;

    const tarefaAtualizada = await atualizaSituacao(parseInt(id), situacao);

    res.status(200).json(tarefaAtualizada);
  } catch (error) {
    next(error);
  }
});

export default tarefaRouts;
