import React from "react";

export default function Filter({
  filterTitle,
  setFilterTitle,
  filterRating,
  setFilterRating,
}) {
  return (
    <div className="filter">
      <div className="field">
        <label className="label">Title</label>
        <input
          className="input"
          value={filterTitle}
          onChange={(e) => setFilterTitle(e.target.value)}
          placeholder="Search by title..."
        />
      </div>

      <div className="field">
        <label className="label">Min Rating</label>
        <select
          className="select"
          value={filterRating}
          onChange={(e) => setFilterRating(Number(e.target.value))}
        >
          <option value={0}>All</option>
          <option value={1}>1+</option>
          <option value={2}>2+</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
          <option value={4.5}>4.5+</option>
        </select>
      </div>
    </div>
  );
}
