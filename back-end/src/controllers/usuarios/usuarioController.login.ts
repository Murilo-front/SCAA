import { userReadService } from "../../database/services/usuario/userRead.service";
import { Usuario } from "./usuarioController";
import bcrypt from "bcrypt";

export async function verificaLogin(userInfo: {
  nome: string;
  senha: string;
}): Promise<[string, number, string]> {
  let divergencia: string = "";
  let userId: number = 0;
  let perfil: string = "";
  const usuariosdb: Usuario[] | null = await userReadService.getAll();
  if (usuariosdb.length) {
    for (const usuario of usuariosdb) {
      // Confere se pelo menos alguma das informações digitadas coincide com as armazenadas
      if (usuario.nome == userInfo.nome) {
        let compareSenha: boolean = await bcrypt.compare(
          userInfo.senha,
          usuario.senha,
        );

        switch (compareSenha) {
          case false:
            divergencia = "senha";
            break;
          case true:
            userId = usuario.id;
            perfil = usuario.perfil as string;
            divergencia = "nenhuma";
            break;
        }
      }
    }
    // Caso nennhuma informação coincida informa que a divergencia é o usuario
    if (divergencia === "") {
      divergencia = "usuario";
    }
  } else {
    // Caso não tenha informações de cadastro
    divergencia = "cadastro";
  }
  return [divergencia, userId, perfil];
}
