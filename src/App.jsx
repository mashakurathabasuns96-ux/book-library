import React from 'react'
import BookCard from './components/BookCard'
import './index.css'

const books = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    year: 1960,
    description: "A powerful novel about racial injustice and moral growth in the American South."
  },
  {
    id: 2,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    year: 2011,
    description: "A sweeping exploration of human history — how biology and culture shaped us."
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    year: 1937,
    description: "A classic adventure tale of Bilbo Baggins on a journey that changes him forever."
  },
  {
    id: 4,
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    genre: "Mystery",
    year: 2005,
    description: "A dark, twisty mystery combining investigative journalism and family secrets."
  },
  {
    id: 5,
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help",
    year: 2018,
    description: "Practical techniques for building good habits and breaking bad ones through tiny changes."
  }
]

// helper: compute most common genre
function mostCommonGenre(list) {
  const counts = {}
  list.forEach(b => counts[b.genre] = (counts[b.genre] || 0) + 1)
  let max = 0, genre = ''
  for (const g in counts) {
    if (counts[g] > max) { max = counts[g]; genre = g }
  }
  return genre
}

export default function App() {
  const totalBooks = books.length
  const commonGenre = mostCommonGenre(books)

  return (
    <div className="container">
      <header className="header">
        <h1>My Book Collection</h1>
        <p className="subtitle">Books That Changed My Perspective</p>
      </header>

      <main>
        <section className="summary">
          <p><strong>Total books:</strong> {totalBooks}</p>
          <p><strong>Most common genre:</strong> {commonGenre || '—'}</p>
        </section>

        <section className="books-grid">
          {books.map(book => (
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              genre={book.genre}
              year={book.year}
              description={book.description}
            />
          ))}
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Book Lover</p>
        <p>Made by: Mashkura Thabasum M M &nbsp; | &nbsp; <a href="mailto:Mashkura244@gmail.com">Mashkura244@gmail.com</a></p>
      </footer>
    </div>
  )
}
