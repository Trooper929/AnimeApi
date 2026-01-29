import { useState } from "react";
import { searchAnime } from "../services/jikanApi";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

export default function Browse() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const { favorites, toggleFavorites } = useContext(FavoritesContext);

  function handleSearch() {
    searchAnime(query)
      .then((res) => {
        setResults(res.data.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }

  return (
    <div className="browse">
      <h1>Browse</h1>

      <input
        type="text"
        placeholder="Search anime"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="results">
        {results.map((anime) => {
          const isFavorite = favorites.some(
            (item) => item.mal_id === anime.mal_id,
          );

          return (
            <div key={anime.mal_id} className="anime-card">
              <Link to={`/anime/${anime.mal_id}`}>
                <img
                  src={anime.images.jpg.image_url}
                  alt={anime.title}
                  width="150"
                />
                <h3>{anime.title}</h3>
              </Link>

              <button onClick={() => toggleFavorites(anime)}>
                {isFavorite ? "Remove Favorite" : "Add to Favorites"}
              </button>
            </div>
          );
        })}
      </div>

      <button onClick={handleSearch}>Search</button>
    </div>
  );
}
