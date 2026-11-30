
"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export async function votar(escolha: string) {

    // Verifica se o usuário está logado.
    const usuario = await getSession();

    if (!usuario) {
        return {
            sucesso: false,
            mensagem: "Você precisa estar logado."
        };
    }

    // Verifica se a escolha é válida.
    if (escolha !== "desistir" && escolha !== "continuar") {
        return {
            sucesso: false,
            mensagem: "Opção de voto inválida."
        };
    }

    // Cria o voto ou atualiza o existente.
    await prisma.vote.upsert({
        where: {
            userId: usuario.id
        },

        update: {
            choice: escolha
        },

        create: {
            userId: usuario.id,
            choice: escolha
        }
    });

    return {
        sucesso: true,
        mensagem: "Seu voto foi registrado!"
    };
}
