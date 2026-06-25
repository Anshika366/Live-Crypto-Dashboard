import { Link } from "react-router-dom";

function CoinCard({ coin }) {
  return (
    <Link className="card" to={`/coin/${coin.id}`}>
      <img src={coin.image} alt={coin.name} />

      <h3>{coin.name}</h3>

      <p className="price">${coin.current_price}</p>

      <p
        className={
          coin.price_change_percentage_24h > 0 ? "positive" : "negative"
        }
      >
        {coin.price_change_percentage_24h.toFixed(2)}%
      </p>
    </Link>
  );
}

export default CoinCard;
