import type { RootState } from "../redux/store";
import type { Coin } from "../models/Coin";
import styles from "../styles/SelectedCoinsModal.module.css";
import { useDispatch, useSelector } from "react-redux";
import { addCoin, removeCoin } from "../redux/selectedCoinsSlice";


interface SelectedCoinsModalProps {
    onClose: () => void;
    pendingCoin: Coin | null;
}

export default function SelectedCoinsModal({
    onClose,
    pendingCoin,
}: SelectedCoinsModalProps) {
    const dispatch = useDispatch();
    const selectedCoins = useSelector((state: RootState) => state.selectedCoins.selectedCoins);

    function handleReplaceCoin(coinToRemove: Coin) {
        if (!pendingCoin) {
            return;
        }

        dispatch(removeCoin(coinToRemove));
        dispatch(addCoin(pendingCoin));
        onClose();
    }


    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2>Selected Coins</h2>
                <p>Pending coin: {pendingCoin?.name}</p>

                <ul>
                    {selectedCoins.map((coin) => (
                        <li key={coin.id}>
                            <span>{coin.name}</span>

                            <button onClick={() => handleReplaceCoin(coin)}>
                                Remove
                            </button>
                        </li>
                    ))}
                </ul>

                <button onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
}