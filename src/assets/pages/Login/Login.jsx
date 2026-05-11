import styles from "../../../styles/Login.module.css";

function Login() {
    return (
        <section className={styles.loginContainer}>
            <div className={styles.loginBox}>
                <h1 className={styles.storeName}>Top Lanches</h1>
                <h2 className={styles.title}>Login</h2>

                <div className={styles.form}>
                    <div className={styles.campo}>
                        <label>Email:</label>
                        <input type="email" placeholder="Insira seu E-mail" />
                    </div>

                    <div className={styles.campo}>
                        <label>Senha:</label>
                        <input type="password" placeholder="Insira sua Senha" />
                    </div>

                    <button className={styles.loginButton}>Entrar</button>

                    <a href="#" className={styles.forgotPassword}>
                        Esqueci minha senha!
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Login;