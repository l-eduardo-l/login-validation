
"use client";

import "./cabecalho.css";
import { useRouter } from "next/navigation";
import { logout } from "@/app/actions/logout";

export default function CabecalhoHome() {

    const router = useRouter();

    // Abre a página de perfil.
    function abrirPerfil() {
        router.push("/perfil");
    }

    return (
        <div className="cont_cabecalho">

            <img src="/logo.png" alt="Logo do grande site" className="logoSite"/>

            <div className="contbutton">
                <button
                    className="conta"
                    onClick={abrirPerfil}
                >
                    Perfil
                </button>

                <form 
                    action={logout}>
                    
                    <button className="logout" 
                        type="submit">
                        Sair da conta
                    </button>
                </form>
            </div>

        </div>
    );
}
