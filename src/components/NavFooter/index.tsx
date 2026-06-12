import styles from "./index.module.less";

const NavFooter = () => {
    return (
        <div className={styles.footer}>
            <a href="https://www.baidu.com" target="_blank" rel="noopener noreferrer">
                百度
            </a>
            <span className={styles.gutter}>|</span>
            <a href="https://www.google.com" target="_blank" rel="noopener noreferrer">
                谷歌
            </a>
            <span className={styles.gutter}>|</span>
            <a href="https://www.github.com" target="_blank" rel="noopener noreferrer">
                GitHub
            </a>
            <div>
                <span>Copyright © 2024 Jack</span>
            </div>
        </div>
    );
}
export default NavFooter;