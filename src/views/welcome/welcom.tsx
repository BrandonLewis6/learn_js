import styles from "./index.module.less";

export default function Welcome() {
    return <div className={styles.welcome}>
        <div className={styles.content}>
            <div className={styles.subtitle}>欢迎体验</div>
            <div className={styles.title}>React通用后台管理系统</div>
            <div className={styles.desc}>React+ReactRouter+antd+Typescript+Vite</div>
        </div>
        <div className={styles.img}></div>
    </div>
}