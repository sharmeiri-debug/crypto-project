import { useState  } from "react";
import type { Coin } from "../models/Coin";
import styles from "../styles/CoinCard.module.css";
import { getCoinPrices } from "../services/CoinService";
import type { Prices } from "../models/Prices";
import { useDispatch, useSelector } from "react-redux";
import { addCoin, removeCoin } from "../redux/selectedCoinsSlice";
import type { RootState } from "../redux/store";

interface CoinCardProps {
  coin: Coin;
  onOpenModal: ( coin: Coin ) => void;
}

export default function CoinCard({
   coin,
   onOpenModal  
   }: CoinCardProps) {
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const [prices, setPrices] = useState<Prices | null>(null);
  const dispatch = useDispatch();
  const selectedCoins = useSelector(
    (state: RootState) => state.selectedCoins.selectedCoins
  );
  const isSelected = selectedCoins.some(
    (selectedCoin) => selectedCoin.id === coin.id
  );

  async function handleMoreInfo() {
    setShowMoreInfo((prev) => !prev);

    if (prices) {
      return;
    }

    const data = await getCoinPrices(coin.id);



    setPrices(data);
  }
  function handleSwitch(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.checked) {
      if (selectedCoins.length >= 5) {
        onOpenModal(coin);
        return;
      }
      dispatch(addCoin(coin));
    }
    else {
      dispatch(removeCoin(coin));
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.coinIdentity}>
          <img
            src={coin.image}
            alt={coin.name}
            className={styles.image}
          />

          <div>
            <h3 className={styles.symbol}>
              {coin.symbol.toUpperCase()}
            </h3>

            <p className={styles.name}>{coin.name}</p>
          </div>
        </div>

        <label className={styles.switch}>
          <input type="checkbox"
          checked={isSelected}
                 onChange={handleSwitch}
               />
               <span className={styles.slider}></span>
        </label>
      </div>

      <button
        className={styles.moreInfoButton}
        onClick={handleMoreInfo}
      >
        More Info
      </button>

      {showMoreInfo && (
        <div className={styles.moreInfo}>
          {prices ? (
            <>
              <p>${prices.usd}</p>
              <p>€{prices.eur}</p>
              <p>₪{prices.ils}</p>
            </>
          ) : (
            <p>Loading...</p>
          )}
        </div>
      )}
    </div>
  );
}