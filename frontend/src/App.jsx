import { useApi } from "./hooks/useApi";

// Temporary page that checks the API client (EM-2). MU-1 replaces it with routing.
function App() {
  const { data, loading, error } = useApi("/listings");

  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">Error: {error.message}</p>;

  return (
    <ul>
      {data.map((listing) => (
        <li key={listing.id}>{listing.title}</li>
      ))}
    </ul>
  );
}

export default App;
