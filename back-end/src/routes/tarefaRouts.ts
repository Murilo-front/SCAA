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
import { io } from "../app";
import { AppError } from "../erros/AppError";

const tarefaRouts = express.Router();

tarefaRouts.post("/", async (req, res, next) => {
  try {
    const { titulo, carga, data, tipo, descricao } = req.body;
    const idAluno: number | undefined = req.session.userId;

    if (!idAluno) {
      throw new AppError("Aluno não identificado");
    }

    const tarefa = await criaTarefa(
      titulo,
      carga,
      data,
      tipo,
      descricao,
      idAluno!,
    );

    io.emit("nova_tarefa", tarefa.toJSON());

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

      if (!idAluno) {
        throw new AppError("Aluno não identificado");
      }

      let arrayTarefas: TarefasArray[] = await recuperaTarefas(
        situacao as string,
        idAluno,
      );
      res.status(201).json(arrayTarefas);
    } else if (perfil == "coordenador") {
      let arrayTarefas: TarefasArray[] = await recuperaTarefas(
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

    io.emit("tarefa_atualizada", {
      id,
      titulo,
    });

    res.status(201).json(tarefaAtualizada);
  } catch (error) {
    next(error);
  }
});

tarefaRouts.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    await deletaTarefa(parseInt(id));

    io.emit("tarefa_deletada", id);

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

    io.emit("tarefa_situacao", id);

    res.status(200).json(tarefaAtualizada);
  } catch (error) {
    next(error);
  }
});

export default tarefaRouts;
