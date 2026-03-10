import {
  userDisponivel,
  idAleatorio,
  idUser,
} from "./usuarioController.cadastro";
import { AppError } from "../../erros/AppError";
import { userReadService } from "../../database/services/usuario/userRead.service";
import { userWriteService } from "../../database/services/usuario/userWrite.service";
import { verificaLogin } from "./usuarioController.login";
import bcrypt from "bcrypt";

export interface Usuario {
  id: number;
  nome: string;
  senha: string;
  email?: string;
  perfil?: string;
}

export let ids: number[] = [];
export let indexUsuario: number;

export class NewUser {
  private _id: number = idUser;
  constructor(
    private nome: string,
    private senha: string,
    private email?: string,
    private perfil?: string,
  ) {}

  get getId() {
    return this._id;
  }

  get getUser() {
    return this.email && this.perfil
      ? {
          id: this._id,
          nome: this.nome,
          senha: this.senha,
          email: this.email,
          perfil: this.perfil,
        }
      : {
          id: this._id,
          nome: this.nome,
          senha: this.senha,
        };
  }
}

// Method POST - cadasto
export async function criaUser(
  nomeValor: string,
  senhaValor: string,
  emailValor: string,
  perfilValor: string,
) {
  let user = new NewUser(nomeValor, senhaValor, emailValor, perfilValor);
  let userInfo: Usuario = user.getUser;

  let cadastroNovo: boolean = true;
  let igualdade: string = "";

  const usuariosdb: Usuario[] | null = await userReadService.getAll();
  if (usuariosdb.length) {
    // Manda informações do objeto para função que confirma se o cadastro já existe
    [cadastroNovo, igualdade] = await userDisponivel(userInfo);
  }
  if (cadastroNovo) {
    let hashSenha: string = await bcrypt.hash(userInfo.senha, 10);
    userInfo.senha = hashSenha;
    await userWriteService.create(userInfo);
    await idAleatorio();
    return userInfo;
  }
  throw new AppError(igualdade, 409);
}

// Method GET - login
export async function procuraUser(userInfo: { nome: string; senha: string }) {
  const [divergencia, userId, perfil] = await verificaLogin(userInfo);
  // Condicional de retorno
  if (divergencia !== "nenhuma") {
    throw new AppError(divergencia, 401);
  } else {
    let usuarioLogado = {
      id: userId,
      perfil: perfil,
    };
    return usuarioLogado;
  }
}

// Method GET
export async function recuperaUsers() {
  const usuarios = await userReadService.getAll();
  if (!usuarios.length) {
    throw new AppError("Nenhum usuário cadastro", 204);
  }
  return usuarios;
}

// Method GET
export async function recuperaUserLogin(usuarioId: number) {
  const user = await userReadService.getById(usuarioId);
  if (!user) {
    throw new AppError("Usuário não encontrado", 404);
  }
  return user;
}
