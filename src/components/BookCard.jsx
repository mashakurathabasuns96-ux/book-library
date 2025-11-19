import React from 'react'

export default function BookCard({ title, author, genre, year, description }) {
  return (
    <article className="book-card">
      <h2 className="book-title">{title}</h2>
      <p className="book-meta">{author} · {genre} · {year}</p>
      <p className="book-desc">{description}</p>
      <div className="card-actions">
        <button className="btn">Details</button>
        <button className="btn btn-outline">Add to Shelf</button>
      </div>
    </article>
  )
}
