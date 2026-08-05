import styles from "../styles/About.module.css";

export default function About() {
  return (
    <div className={styles.container}>
      <h1>About Crypto Tracker</h1>

      <p>
        Crypto Tracker is a React application that allows users to explore
        cryptocurrency market data in a simple and interactive way.
      </p>

      <section>
        <h2>Main Features</h2>

        <ul>
          <li>Browse the top cryptocurrencies.</li>
          <li>View detailed information for every coin.</li>
          <li>Select up to five favorite coins.</li>
          <li>Watch live price updates.</li>
          <li>Receive AI-powered educational recommendations.</li>
        </ul>
      </section>

      <section>
        <h2>Technologies</h2>

        <div className={styles.techList}>
          <span>React</span>
          <span>TypeScript</span>
          <span>Redux Toolkit</span>
          <span>React Router</span>
          <span>Recharts</span>
          <span>CoinGecko API</span>
          <span>CryptoCompare API</span>
          <span>OpenRouter AI</span>
        </div>
      </section>

      <section>
        <h2>Developer</h2>
        <h3>Sharon Meiri</h3>
        <h3>שרון מאירי</h3>

        <p>
          This project was developed as part of a React and TypeScript learning
          project demonstrating API integration, Redux state management,
          LocalStorage, real-time updates and AI integration.
        </p>
      </section>
    </div>
  );
}