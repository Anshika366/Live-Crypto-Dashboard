import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchCoinDetails } from "../services/api";
import Loader from "../components/Loader";
import "../styles/details.css";

function CoinDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["coin", id],
    queryFn: () => fetchCoinDetails(id),
    staleTime: 300000,
    refetchInterval: 10000,
  });

  if (isLoading) return <Loader />;

  if (isError) return <h2>Error Loading Coin</h2>;

  return (
    <div className="details-card">
      <button onClick={() => navigate("/")}>← Back to Dashboard</button>

      <img src={data.image.large} alt={data.name} />

      <h1>{data.name}</h1>

      <h2>${data.market_data.current_price.usd}</h2>

      <p>Rank: {data.market_cap_rank}</p>

      <div
        dangerouslySetInnerHTML={{
          __html: data.description.en.slice(0, 300),
        }}
      ></div>

      <div className="stats">
        <div>
          <h4>Market Cap</h4>
          <p>${data.market_data.market_cap.usd}</p>
        </div>

        <div>
          <h4>24h High</h4>
          <p>${data.market_data.high_24h.usd}</p>
        </div>

        <div>
          <h4>24h Low</h4>
          <p>${data.market_data.low_24h.usd}</p>
        </div>
      </div>
    </div>
  );
}

export default CoinDetails;
