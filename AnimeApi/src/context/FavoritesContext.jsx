import { createContext, useState } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  function toggleFavorites(anime) {
    setFavorites((prev) => {
      const alreadyFav = prev.some((item) => item.mal_id === anime.mal_id);
      if (alreadyFav) {
        return prev.filter((item) => item.mal_id !== anime.mal_id);
      }
      return [...prev, anime];
    });
  }
  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}
