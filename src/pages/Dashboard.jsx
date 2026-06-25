import { useQuery } from "@tanstack/react-query";
import { fetchCoins } from "../services/api";
import Loader from "../components/Loader";
import CoinCard from "../components/CoinCard";
import "../styles/dashboard.css";

function Dashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["coins"],
    queryFn: fetchCoins,
    staleTime: 300000,
  });

  if (isLoading) return <Loader />;

  if (isError) return <h2>Error Loading Data</h2>;

  return (
    <div className="container">
      <h1>Top Cryptocurrencies</h1>

      <div className="grid">
        {data.slice(0, 12).map((coin) => (
          <CoinCard key={coin.id} coin={coin} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
