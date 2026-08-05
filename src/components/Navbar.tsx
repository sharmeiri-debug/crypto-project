import { NavLink } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  function getLinkClass({ isActive }: { isActive: boolean }) {
    return `${styles.link} ${isActive ? styles.activeLink : ""}`;
  }

  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>Crypto Project</h2>

      <div className={styles.links}>
        <NavLink to="/" className={getLinkClass}>
          Home
        </NavLink>

        <NavLink to="/live-reports" className={getLinkClass}>
          Live Reports
        </NavLink>

        <NavLink to="/ai-recommendation" className={getLinkClass}>
          AI Recommendation
        </NavLink>

        <NavLink to="/about" className={getLinkClass}>
          About
        </NavLink>
      </div>
    </nav>
  );
}