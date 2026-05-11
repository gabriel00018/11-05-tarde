import styles from "../../../styles/Footer.module.css";

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.logo}>🍔</div>
            <p className={styles.texto}>© 2024 Top Lanches - Todos os direitos reservados</p>
            <div className={styles.logo}>🍟</div>
        </footer>
    );
}

export default Footer;