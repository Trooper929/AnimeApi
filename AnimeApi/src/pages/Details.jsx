import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAnimeById } from "../services/jikanApi";

export default function Details() {
  const { id } = useParams();

  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getAnimeById(id)
      .then((res) => {
        setAnime(res.data.data);
      })
      .catch((err) => {
        setError(err);
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error)
    return (
      <p>
        Monkeys breaking the site from within, working on a fix as we speak.
      </p>
    );
  if (!anime) return <p>Not found.</p>;

  return (
    <div className="details">
      <h1>{anime.title}</h1>

      <img
        src={anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url}
        alt={anime.title}
        width="250"
      />

      <p>
        <b>Score:</b> {anime.score ?? "N/A"}
      </p>

      <p>{anime.synopsis || "No synopsis available."}</p>
    </div>
  );
}
