import IllustrationImg from "../assets/images/illustration.svg";
import LogoImg from "../assets/images/logo.svg";
import { Button } from "../components/Button";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

import '../styles/auth.scss';

export function NewRoom() {
    const { user, signInWithGoogle } = useAuth();

    return (
        <div id="page-auth">
            <aside>
                <img src={IllustrationImg} alt="Imagem não encontrada" />
                <strong>Crie salas em tempo real</strong>
                <p>Tire suas duvidas em tempo real</p>
            </aside>
            <main>
                <div className="main-content">
                    <img src={LogoImg} alt="Logo não encontrado" />
                    <h2>Criar uma nova sala</h2>
                    <form>
                        <input
                            type="text"
                            placeholder="Nome da Sala"
                        />
                        <Button type="submit">
                            Criar sala
                        </Button>
                    </form>
                    <p>
                        Quer entrar em uma sala existente? <Link to="/">Clique aqui</Link>
                    </p>
                </div>
            </main>
        </div>
    );
}