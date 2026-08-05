import { useEffect, useState } from "react";
import styles from "../styles/Header.module.css";

export default function Header() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    function handleScroll() {
      setOffset(window.scrollY * 0.7);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={styles.hero}
      style={{
        backgroundPositionY: `${-offset}px`,
      }}
    >
      <div className={styles.overlay}>
        <h1>Cryptonite</h1>

        <p>
          Explore the cryptocurrency market in real time with AI insights.
        </p>
      </div>
    </header>
  );
}