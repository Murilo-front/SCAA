import { raw } from "express";
import { User } from "../../models/usuario.models";

class UserWriteService {
  async create(data: {
    id: number;
    nome: string;
    senha: string;
    email?: string;
    perfil?: string;
  }) {
    return await User.create(data);
  }
}

export const userWriteService = new UserWriteService();
