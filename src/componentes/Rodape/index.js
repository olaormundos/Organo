import './rodape.css'

const Rodape = () => {
    return(
        <footer className="footer">
            <section>
                <ul>
                    <li>
                        <a href="facebook.com" target="_blank">
                            <img src="../imagens/fb.png" alt="Logo Facebook" />
                        </a>
                    </li>
                    <li>
                        <a href="twitter.com" target="_blank">
                            <img src="../imagens/tw.png" alt="Logo Twitter" />
                        </a>
                    </li>
                    <li>
                        <a href="instagram.com" target="_blank">
                            <img src="../imagens/ig.png" alt="Logo Instragram" />
                        </a>
                    </li>
                </ul>
            </section>
            <section>
                <img src="../imagens/logo.png" alt="logo do site" />
            </section>
            <section>
                <p>
                    Desenvolvido por Vanderlei Ormundo.
                </p>
            </section>
        </footer>
    )
}

export default Rodape