import React, { useState } from "react";

const AddMovie = ({ onAdd }) => {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newMovie);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input name="title" placeholder="Titre" onChange={handleChange} value={newMovie.title} style={styles.input} />
      <input name="description" placeholder="Description" onChange={handleChange} value={newMovie.description} style={styles.input} />
      <input name="posterURL" placeholder="URL de l'affiche" onChange={handleChange} value={newMovie.posterURL} style={styles.input} />
      <input type="number" name="rating" placeholder="Note (0-10)" onChange={handleChange} value={newMovie.rating} style={styles.input} min="0" max="10" />
      <button type="submit" style={styles.button}>+ Ajouter</button>
    </form>
  );
};

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    width: "250px",
    backgroundColor: "#222",
    color: "#fff",
  },
  button: {
    backgroundColor: "#E50914",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default AddMovie;
