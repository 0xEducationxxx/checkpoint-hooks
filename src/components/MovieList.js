import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  if (!movies.length) {
    return (
      <div className="empty">
        <div className="emptyCard">
          <h3 className="h3">No movies found</h3>
          <p className="muted">Try changing the filters or add a new movie.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list">
      {movies.map((m, idx) => (
        <MovieCard key={m.title + idx} movie={m} />
      ))}
    </div>
  );
}
