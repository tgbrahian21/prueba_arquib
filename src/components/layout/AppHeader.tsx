import styles from "./AppHeader.module.css";

export function AppHeader() {
  return (
    <header className={styles.header}>
      <p className={styles.kicker}>Hace mucho tiempo, en una galaxia muy, muy lejana…</p>
      <h1 className={styles.title}>Personajes de Star Wars</h1>
      <p className={styles.subtitle}>
        Explora a cada personaje, las películas en las que aparece, quién las dirigió y
        los planetas que se ven en ellas.
      </p>
    </header>
  );
}
