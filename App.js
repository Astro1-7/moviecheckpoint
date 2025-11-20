import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";
import MovieDescription from "./components/MovieDescription";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Stranger Things",
      description: "Une bande d’enfants fait face à des forces surnaturelles à Hawkins.",
      posterURL: "https://thedigitalbits.com/media/k2/items/cache/0561feaa86a9d43b7dc634e81b54e049_XL.jpg",
      rating: 9,
      trailer: "https://www.youtube.com/embed/b9EkMc79ZSU",
    },
    {
      id: 2,
      title: "Money Heist (La Casa de Papel)",
      description: "Un groupe de braqueurs s’attaque à la Fabrique nationale de la monnaie d’Espagne.",
      posterURL: "https://wallpapers.com/images/hd/money-heist-la-casa-de-papel-fscfc96hx9j8h2cq.jpg",
      rating: 8,
      trailer: "https://www.youtube.com/embed/hMANIarjT50",
    },
    {
      id: 3,
      title: "The Witcher",
      description: "Un sorceleur chasse des monstres dans un monde brutal et magique.",
      posterURL: "https://sevenswords.uk/wp-content/uploads/2025/03/the-witcher-tv-scaled.jpg",
      rating: 8,
      trailer: "https://www.youtube.com/embed/ndl1W4ltcmg",
    },
    {
      id: 4,
      title: "Breaking Bad",
      description: "Un professeur de chimie devient fabricant de méthamphétamine.",
      posterURL: "https://www.slashgear.com/img/gallery/netflix-brings-breaking-bad-in-4k/intro-import.jpg",
      rating: 10,
      trailer: "https://www.youtube.com/embed/HhesaQXLuRY",
    },
    {
      id: 5,
      title: "Narcos",
      description: "L’histoire vraie de la montée et la chute de Pablo Escobar.",
      posterURL: "https://m.media-amazon.com/images/I/91jkF8kLQqL._AC_UF1000,1000_QL80_.jpg",
      rating: 9,
      trailer: "https://www.youtube.com/embed/U7elNhHwgBU",
    },
    {
      id: 6,
      title: "Wednesday",
      description: "Les aventures macabres de Wednesday Addams à Nevermore Academy.",
      posterURL: "https://images.justwatch.com/backdrop/301994024/s640/wednesday",
      rating: 8,
      trailer: "https://www.youtube.com/embed/Di310WS8zLk",
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const handleAddMovie = (movie) => {
    setMovies([
      ...movies,
      { ...movie, id: movies.length + 1, trailer: movie.trailer || "" },
    ]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating === ratingFilter
  );

  return (
    <Router>
      <div style={styles.app}>
        <header style={styles.header}>
          <h1 style={styles.logo}>
            NETFLIX<span style={{ color: "#fff" }}>CLONE</span>
          </h1>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <div style={{ textAlign: "center" }}>
                  <Filter
                    setTitleFilter={setTitleFilter}
                    setRatingFilter={setRatingFilter}
                  />
                  <AddMovie onAdd={handleAddMovie} />
                </div>
                <MovieList movies={filteredMovies} />
              </>
            }
          />
          <Route
            path="/movie/:id"
            element={<MovieDescription movies={movies} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  app: {
    backgroundColor: "#141414",
    minHeight: "100vh",
    color: "#fff",
    fontFamily: "Helvetica Neue, Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    borderBottom: "3px solid #E50914",
    backgroundColor: "#000",
    boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
  },
  logo: {
    color: "#E50914",
    fontSize: "36px",
    fontWeight: "bold",
    letterSpacing: "2px",
    textShadow: "2px 2px 8px rgba(0,0,0,0.6)",
  },
};

export default App;
