
"use client";

import { useState } from "react";
import { votar } from "@/app/actions/votar";
import "./votacao.css";

type VotacaoProps = {
    escolhaInicial: string | null;
};

export default function Votacao({ escolhaInicial }: VotacaoProps) {

    // Guarda a escolha atual do usuário.
    const [escolha, setEscolha] = useState(escolhaInicial);

    // Controla o carregamento dos botões.
    const [carregando, setCarregando] = useState(false);

    // Guarda mensagens de retorno.
    const [mensagem, setMensagem] = useState("");

    // Função executada quando o usuário escolhe uma opção.
    async function registrarVoto(opcao: string) {
        setCarregando(true);
        setMensagem("");

        try {
            const resultado = await votar(opcao);

            if (!resultado.sucesso) {
                setMensagem(resultado.mensagem);
                return;
            }

            // Atualiza a escolha exibida na tela.
            setEscolha(opcao);
            setMensagem(resultado.mensagem);

        } catch {
            setMensagem("Não foi possível registrar seu voto.");
        } finally {
            setCarregando(false);
        }
    }

    return (
        <section className="area-votacao">

            <h2>Qual caminho você vai escolher?</h2>

            <div className="opcoes-votacao">

                <button
                    className={`opcao-voto ${escolha === "desistir" ? "selecionada" : ""}`}
                    onClick={() => registrarVoto("desistir")}
                    disabled={carregando}
                >
                    <h3>Trancar a faculdade</h3>
                    <p>Desista dos seus sonhos e morra.</p>
                </button>

                <button
                    className={`opcao-voto ${escolha === "continuar" ? "selecionada" : ""}`}
                    onClick={() => registrarVoto("continuar")}
                    disabled={carregando}
                >
                    <h3>Tenta mais uma vez, guerreiro</h3>
                    <p>O Renato Cariane não gostaria de te ver fracassando.</p>
                </button>

            </div>

            {escolha && (
                <p className="descricao-escolha">
                    Sua escolha atual: {
                        escolha === "desistir"
                            ? "Trancar a faculdade — Desista dos seus sonhos e morra."
                            : "Tenta mais uma vez, guerreiro — O Renato Cariane não gostaria de te ver fracassando."
                    }
                </p>
            )}

            {mensagem && <p>{mensagem}</p>}

            {carregando && <p>Salvando seu voto...</p>}

        </section>
    );
}
