import React, { useState } from "react";

export default function AddMovie({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState(4);

  const submit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !posterURL.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
      posterURL: posterURL.trim(),
      rating: Number(rating),
    });

    setTitle("");
    setDescription("");
    setPosterURL("");
    setRating(4);
  };

  return (
    <form className="add" onSubmit={submit}>
      <div className="addHead">
        <h3 className="h3">Add a new movie</h3>
        <button className="btn" type="submit">
          <span className="btnDot" />
          Add
        </button>
      </div>

      <div className="grid">
        <div className="field">
          <label className="label">Title</label>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Dune"
          />
        </div>

        <div className="field">
          <label className="label">Rating (0 - 5)</label>
          <input
            className="input"
            type="number"
            min="0"
            max="5"
            step="0.1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
        </div>

        <div className="field full">
          <label className="label">Poster URL</label>
          <input
            className="input"
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="field full">
          <label className="label">Description</label>
          <textarea
            className="textarea"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description..."
          />
        </div>
      </div>
    </form>
  );
}
