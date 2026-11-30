
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "@/components/perfil/EditarPerfil.css"
import { editarPerfil } from "@/app/actions/editarperfil";
import { alterarSenha } from "@/app/actions/alterarSenha";

type EditarPerfilProps = {
    nome: string;
    usuario: string;
    email: string;
};

export default function EditarPerfil({
    nome,
    usuario,
    email
}: EditarPerfilProps) {

    const router = useRouter();

    // Dados do perfil.
    const [nomeAtual, setNomeAtual] = useState(nome);
    const [usuarioAtual, setUsuarioAtual] = useState(usuario);
    const [emailAtual, setEmailAtual] = useState(email);

    // Dados da senha.
    const [senhaAtual, setSenhaAtual] = useState("");
    const [novaSenha, setNovaSenha] = useState("");
    const [confirmaSenha, setConfirmaSenha] = useState("");

    // Controle do botão e das mensagens.
    const [mensagem, setMensagem] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function salvarAlteracoes() {

        setCarregando(true);
        setMensagem("");

        try {

            // Primeiro salva os dados do perfil.
            const resultadoPerfil = await editarPerfil(
                nomeAtual,
                usuarioAtual,
                emailAtual
            );

            if (!resultadoPerfil.sucesso) {
                setMensagem(resultadoPerfil.mensagem);
                return;
            }

            // Verifica se o usuário deseja alterar a senha.
            const desejaAlterarSenha =
                senhaAtual || novaSenha || confirmaSenha;

            if (desejaAlterarSenha) {

                const resultadoSenha = await alterarSenha(
                    senhaAtual,
                    novaSenha,
                    confirmaSenha
                );

                if (!resultadoSenha.sucesso) {
                    setMensagem(resultadoSenha.mensagem);
                    return;
                }
            }

            // Se tudo deu certo, volta para a Home.
            router.push("/home");

        } catch {
            setMensagem("Ocorreu um erro ao salvar as alterações.");
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="contPerfil">

            <div className="contInput">
                <h1>Meu perfil</h1>

                <h2>Informações pessoais</h2>

                <label>Nome</label>
                <input
                    value={nomeAtual}
                    onChange={(e) => setNomeAtual(e.target.value)}
                />

                <label>Nome de usuário</label>
                <input
                    value={usuarioAtual}
                    onChange={(e) => setUsuarioAtual(e.target.value)}
                />

                <label>E-mail</label>
                <input
                    type="email"
                    value={emailAtual}
                    onChange={(e) => setEmailAtual(e.target.value)}
                />

                <hr />

                <h2>Alterar senha</h2>

                <label>Senha atual</label>
                <input
                    type="password"
                    value={senhaAtual}
                    onChange={(e) => setSenhaAtual(e.target.value)}
                />

                <label>Nova senha</label>
                <input
                    type="password"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                />

                <label>Confirmar nova senha</label>
                <input
                    type="password"
                    value={confirmaSenha}
                    onChange={(e) => setConfirmaSenha(e.target.value)}
                />

                {mensagem && <p>{mensagem}</p>}
            </div>
            
            <button className="botaoPerfil"
                type="button"
                onClick={salvarAlteracoes}
                disabled={carregando}
            >
                {carregando ? "Salvando..." : "Salvar"}
            </button>

        </div>
    );
}
