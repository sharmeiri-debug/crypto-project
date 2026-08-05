import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import LiveReports from './pages/LiveReports';
import AIRecommendation from './pages/AIRecommendation';
import About from './pages/About';
import Navbar from './components/Navbar';
import styles from './styles/App.module.css';
function App() {
    return (
        <div className={styles.app}>
             <div className={styles.content}>

    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/live-reports" element={<LiveReports />} />
      <Route path="/ai-recommendation" element={<AIRecommendation />} />
      <Route path="/about" element={<About />} />
    </Routes>

  </div>
</div>
    )
}
export default App;