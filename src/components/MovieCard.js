import React from "react";

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;

  const stars = [];
  for (let i = 0; i < 5; i++) {
    if (i < full) stars.push("★");
    else if (i === full && half) stars.push("⯪");
    else stars.push("☆");
  }

  return <span className="stars">{stars.join(" ")}</span>;
}

export default function MovieCard({ movie }) {
  return (
    <div className="card">
      <div className="posterWrap">
        <img className="poster" src={movie.posterURL} alt={movie.title} />
      </div>

      <div className="cardBody">
        <div className="row">
          <h3 className="movieTitle">{movie.title}</h3>
          <span className="rate">{movie.rating.toFixed(1)}</span>
        </div>

        <Stars rating={movie.rating} />

        <p className="desc">{movie.description}</p>
      </div>
    </div>
  );
}
