
import "./home.css";

import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

import CabecalhoHome from "@/components/cabecalho/cabecalho";
import Votacao from "@/components/votacao/votacao";

export default async function HomePage() {

    // Busca a sessão do usuário no servidor.
    const usuario = await getSession();

    // Se não existir uma sessão válida, volta para o login.
    if (!usuario) {
        redirect("/login");
    }

    // Busca o voto que pertence ao usuário logado.
    const voto = await prisma.vote.findUnique({
        where: {
            userId: usuario.id
        }
    });

    return (
        <div>

            <CabecalhoHome />

            <Votacao escolhaInicial={voto?.choice ?? null} />
            
            <h4 className="saudacao">logado com: {usuario.name}!</h4>
        </div>
    );
}
