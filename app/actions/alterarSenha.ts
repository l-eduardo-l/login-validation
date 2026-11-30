
"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { hashPassword, verifyPassword } from "@/lib/password";

type ResultadoSenha = {
    sucesso: boolean;
    mensagem: string;
};

export async function alterarSenha(
    senhaAtual: string,
    novaSenha: string,
    confirmaSenha: string
): Promise<ResultadoSenha> {

    // Verifica se existe um usuário logado.
    const sessao = await getSession();

    if (!sessao) {
        return {
            sucesso: false,
            mensagem: "Você precisa estar logado."
        };
    }

    // Verifica se todos os campos foram preenchidos.
    if (!senhaAtual || !novaSenha || !confirmaSenha) {
        return {
            sucesso: false,
            mensagem: "Preencha todos os campos."
        };
    }

    // Verifica o tamanho mínimo da nova senha.
    if (novaSenha.length < 6) {
        return {
            sucesso: false,
            mensagem: "A nova senha deve ter pelo menos 6 caracteres."
        };
    }

    // Verifica se as novas senhas coincidem.
    if (novaSenha !== confirmaSenha) {
        return {
            sucesso: false,
            mensagem: "As novas senhas não coincidem."
        };
    }

    // Busca o usuário identificado pela sessão.
    const usuario = await prisma.user.findUnique({
        where: {
            id: sessao.id
        }
    });

    if (!usuario) {
        return {
            sucesso: false,
            mensagem: "Usuário não encontrado."
        };
    }

    // Confere se a senha atual está correta.
    const senhaCorreta = await verifyPassword(
        senhaAtual,
        usuario.password
    );

    if (!senhaCorreta) {
        return {
            sucesso: false,
            mensagem: "A senha atual está incorreta."
        };
    }

    // Gera o hash da nova senha.
    const novaSenhaHash = await hashPassword(novaSenha);

    // Atualiza a senha no banco.
    await prisma.user.update({
        where: {
            id: sessao.id
        },
        data: {
            password: novaSenhaHash
        }
    });

    return {
        sucesso: true,
        mensagem: "Senha alterada com sucesso!"
    };
}
