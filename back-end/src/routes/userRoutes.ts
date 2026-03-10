import express from "express";
import {
  criaUser,
  procuraUser,
  recuperaUserLogin,
  recuperaUsers,
  // atualizaConta,
  // deletarConta,
  Usuario,
} from "../controllers/usuarios/usuarioController";

const userRoutes = express.Router();

userRoutes.post("/", async (req, res, next) => {
  try {
    const { nome, senha, email, perfil } = req.body;
    const usuario = await criaUser(nome, senha, email, perfil);

    res.status(201).json(usuario);
  } catch (error) {
    next(error);
  }
});

userRoutes.get("/search", async (req, res, next) => {
  try {
    const usuario = {
      nome: req.query.nome as string,
      senha: req.query.senha as string,
    };
    const usuarioLogado = await procuraUser(usuario);

    req.session.userId = usuarioLogado.id;

    res.status(201).json(usuarioLogado);
  } catch (error) {
    next(error);
  }
});

userRoutes.get("/userLogin", async (req, res, next) => {
  try {
    const id = req.session.userId;
    const usuarioLogado: Usuario | undefined = await recuperaUserLogin(id!);
    res.status(201).json(usuarioLogado);
  } catch (error) {
    next(error);
  }
});

userRoutes.get("/", async (req, res, next) => {
  try {
    const usuarios: Usuario[] | undefined = await recuperaUsers();
    res.status(201).json(usuarios);
  } catch (error) {
    next(error);
  }
});

export default userRoutes;
