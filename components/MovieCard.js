import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div style={styles.card}>
      <Link to={`/movie/${movie.title}`} style={{ textDecoration: "none", color: "white" }}>
        <img src={movie.posterURL} alt={movie.title} style={styles.image} />
        <div style={styles.info}>
          <h3 style={styles.title}>{movie.title}</h3>
          <p style={styles.rating}>⭐ {movie.rating}/10</p>
        </div>
      </Link>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    width: "200px", // ✅ largeur fixe
    margin: "15px",
  },
  image: {
    width: "100%",
    height: "300px", // ✅ hauteur uniforme
    objectFit: "cover", // ✅ conserve les proportions sans déformation
    borderBottom: "2px solid #E50914",
  },
  info: {
    padding: "10px",
    textAlign: "center",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "5px",
  },
  rating: {
    color: "#e5e5e5",
    fontSize: "14px",
  },
};

export default MovieCard;
