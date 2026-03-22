import styles from "./home.module.css";
import { homeData } from "../../data/data";
import Button from "../Button";

function Home({ setCurrentPage }) {
  return (
    <div className={styles.container}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1>{homeData.title}</h1>
        <p>{homeData.description}</p>
        <ul>
          {homeData.highlights.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
        <div className={styles.buttons}>
          {homeData.buttons.map((b, i) => (
            <Button key={i} text={b.text} onClick={() => setCurrentPage(b.page)} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;