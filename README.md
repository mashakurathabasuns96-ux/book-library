# Book Library Collection

A React app showcasing a collection of books using reusable components, built with Vite.

## Components

- `BookCard` — Reusable component to display book details.

## Links
- **GitHub Repository:** 

- **Vercel:** 

### Component Structure

src/
 ├── App.jsx              
 ├── main.jsx              
 ├── index.css            
 ├── components/
 │      └── BookCard.jsx   
 └── ...

###  How the components work

1. App.jsx

Contains the array of books

Sends each book object as props to <BookCard />

Handles layout, header, book count, and grid structure

2. BookCard.jsx

Receives props like title, author, description

Displays each book inside a styled card

3. main.jsx

Attaches the React app to the DOM

Renders <App /> inside root div

### How to Run the Project Locally

Follow these steps:

1. Clone the Repository : git clone 

   cd book-library

2. Install Dependencies : npm install

3. Start the Development Server : npm run dev

4. Open in Browser

Vite will give a link like:

http://localhost:5173