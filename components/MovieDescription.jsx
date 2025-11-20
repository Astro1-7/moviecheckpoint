import React from "react";
import { useParams, Link } from "react-router-dom";

const MovieDescription = ({ movies }) => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <h2 style={{ textAlign: "center" }}>Film introuvable</h2>;

  return (
    <div style={styles.page}>
      <div style={styles.backdrop(movie.posterURL)}>
        <div style={styles.overlay}>
          <h2 style={styles.title}>{movie.title}</h2>
          <p style={styles.description}>{movie.description}</p>
          <iframe
            width="560"
            height="315"
            src={movie.trailer}
            title={movie.title}
            frameBorder="0"
            allowFullScreen
            style={styles.video}
          ></iframe>
          <Link to="/">
            <button style={styles.button}>← Retour à l'accueil</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    height: "100vh",
    color: "#fff",
    textAlign: "center",
  },
  backdrop: (url) => ({
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(${url})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }),
  overlay: {
    maxWidth: "700px",
    padding: "30px",
    background: "rgba(0,0,0,0.6)",
    borderRadius: "10px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  description: {
    fontSize: "18px",
    marginBottom: "20px",
  },
  video: {
    borderRadius: "10px",
    marginBottom: "20px",
  },
  button: {
    backgroundColor: "#E50914",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default MovieDescription;
