import styles from "./navigation.module.css";

function Navigation({ setCurrentPage }) {
  return (
    <nav className={styles.nav}>
      <button onClick={() => setCurrentPage(null)}>Home</button>
      <button onClick={() => setCurrentPage("places")}>Places</button>
      <button onClick={() => setCurrentPage("gallery")}>Gallery</button>
    </nav>
  );
}

export default Navigation;










