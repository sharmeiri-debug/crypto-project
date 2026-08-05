import { useEffect, useState } from "react";
import Header from "../components/Header";
import CoinCard from "../components/CoinCard";
import type { Coin } from "../models/Coin";
import { getCoins } from "../services/CoinService";
import styles from "../styles/Home.module.css";
import SelectedCoinsModal from "../components/SelectedCoinsModal";


function Home() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [pendingCoin, setPendingCoin] = useState<Coin | null>(null);
  const [search, setSearch] = useState("");
  
  
  useEffect(() => {
    async function loadCoins() {
      const data = await getCoins();


      setCoins(data);
    }

    loadCoins();
  }, []);

  function handleOpenModal(coin: Coin) {
    setPendingCoin(coin);
    setShowModal(true);
  }
  function handleCloseModal() {
    setShowModal(false);
    setPendingCoin(null);
  }
  const filteredCoins = coins.filter((coin) => {
    const text = search.toLowerCase();
  
    return (
      coin.name.toLowerCase().includes(text) ||
      coin.symbol.toLowerCase().includes(text)
    );
  });
  return (
    <div className={styles.page}>
      <Header />
      <div className={styles.searchContainer}>
  <input
    type="text"
    placeholder="Search by coin name or symbol..."
    value={search}
    onChange={(event) => setSearch(event.target.value)}
    className={styles.searchInput}
  />
</div>
  
      <section className={styles.summary}>
        <h2>Explore Cryptocurrencies</h2>
  
        <p>
          Browse market data, select up to five coins, and follow their prices
          in real time.
        </p>
  
        <span className={styles.counter}>
          Top {coins.length} Cryptocurrencies
        </span>
      </section>
  
      {showModal && (
        <SelectedCoinsModal
          onClose={handleCloseModal}
          pendingCoin={pendingCoin}
        />
      )}
  
      <div className={styles.coinsContainer}>
        {filteredCoins.map((coin) => (
          <CoinCard
            key={coin.id}
            coin={coin}
            onOpenModal={handleOpenModal}
          />
        ))}
      </div>
    </div>
  );
}
export default Home;