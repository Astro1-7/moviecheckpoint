import React, { useState } from "react";

const Filter = ({ setTitleFilter, setRatingFilter }) => {
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState(0);

  const handleSearch = (e) => {
    e.preventDefault();
    setTitleFilter(searchTitle);
    setRatingFilter(searchRating);
  };

  return (
    <form onSubmit={handleSearch} style={styles.form}>
      <input
        type="text"
        placeholder="Rechercher un film..."
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
        style={styles.input}
      />
      <input
        type="number"
        placeholder="Note minimale (0-10)"
        min="0"
        max="10"
        value={searchRating}
        onChange={(e) => setSearchRating(Number(e.target.value))}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>
        🔍 Rechercher
      </button>
    </form>
  );
};

const styles = {
  form: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    margin: "30px 0",
  },
  input: {
    padding: "10px 15px",
    borderRadius: "5px",
    border: "none",
    width: "220px",
    backgroundColor: "#222",
    color: "#fff",
    fontSize: "14px",
  },
  button: {
    backgroundColor: "#E50914",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },
};

styles.button[":hover"] = {
  backgroundColor: "#b0060e",
};

export default Filter;
