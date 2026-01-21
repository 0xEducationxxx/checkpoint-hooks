import React, { useMemo, useState } from "react";
import "./App.css";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovie from "./components/AddMovie";

const INITIAL_MOVIES = [
  {
    title: "Inception",
    description:
      "A thief who steals corporate secrets through dream-sharing technology is given an impossible task.",
    posterURL:
      "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SL1500_.jpg",
    rating: 4.8,
  },
  {
    title: "Interstellar",
    description:
      "A team travels through a wormhole in space in an attempt to ensure humanity’s survival.",
    posterURL:
      "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg",
    rating: 4.7,
  },
  {
    title: "The Dark Knight",
    description:
      "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into chaos.",
    posterURL:
      "https://tse1.mm.bing.net/th/id/OIP.lCYQZpdqe5UK_DBQgWGfkQHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
    rating: 4.9,
  },
];

export default function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      const titleOk = m.title.toLowerCase().includes(filterTitle.toLowerCase());
      const ratingOk = Number(m.rating) >= Number(filterRating);
      return titleOk && ratingOk;
    });
  }, [movies, filterTitle, filterRating]);

  const handleAddMovie = (newMovie) => {
    setMovies((prev) => [newMovie, ...prev]);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="hero">
          <div>
            <h1 className="title">Movie App</h1>
            <p className="subtitle">
              Add movies and filter by title or minimum rating.
            </p>
          </div>
          <div className="pill">
            <span className="dot" />
            Hooks • Components • Filter
          </div>
        </header>

        <section className="panel">
          <Filter
            filterTitle={filterTitle}
            setFilterTitle={setFilterTitle}
            filterRating={filterRating}
            setFilterRating={setFilterRating}
          />
          <AddMovie onAdd={handleAddMovie} />
        </section>

        <MovieList movies={filteredMovies} />
      </div>
    </div>
  );
}
