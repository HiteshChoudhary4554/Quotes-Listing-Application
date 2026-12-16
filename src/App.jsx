import { useEffect } from "react";
import { useState } from "react";
import Quote from "./components/Quote";

function App() {
  const [quotes, setQuote] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const response = await fetch(
        "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/quotes?page=1&limit=10&query=human",
      );
      const data = await response.json();
      setQuote(data.data.data);
      setLoading(false);
    }
    fetchData();
  }, []);

  return loading ? (
    <div>loading...</div>
  ) : (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 24,
        justifyContent: "center",
        padding: 24,
      }}
    >
      {quotes.map((quote) => (
        <Quote key={quote.id} quote={quote} />
      ))}
    </div>
  );
}
export default App;
