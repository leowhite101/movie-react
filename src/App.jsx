import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import "./App.css";
import Footer from "./components/Footer";
import Home from "./pages/Home";
function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("Avengers");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/movies?s=${encodeURIComponent(submittedSearch)}`,
        );

        const data = await response.json();

        if (!response.ok || data.Response !== "True") {
          throw new Error(data.Error || data.error || "Unable to fetch movies");
        }

        setMovies(data.Search || []);
      } catch (error) {
        setError(error.message);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [submittedSearch]);

  function handleSearch(event) {
    event.preventDefault();

    if (!searchTerm.trim()) return;

    setSubmittedSearch(searchTerm.trim());
  }
  return (
    <>
      <Nav
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
      />
      <Home
        movies={movies}
        loading={loading}
        error={error}
        submittedSearch={submittedSearch}
      />

      <Footer />
    </>
  );
}

export default App;
