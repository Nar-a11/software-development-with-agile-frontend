import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Search.module.css';
import Navbar from '../NavBar/Navbar';

const Search = () => {
  const [query, setQuery] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');
  const [available, setAvailable] = useState('');
  const [tag, setTag] = useState('');
  const [results, setResults] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    setSearched(true);

    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (author) params.append('author', author);
    if (category) params.append('category', category);
    if (tag) params.append('tag', tag);
    if (available === 'Yes') params.append('available', 'true');
    if (available === 'No') params.append('available', 'false');

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/search/?${params.toString()}`);
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        setResults(data);
      } else {
        setErrorMsg('Unexpected response format from server.');
      }
    } catch (error) {
      console.error('Search error:', error);
      setErrorMsg('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className={styles.searchContainer}>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <h2 className={styles.heading}>Search a Library</h2>

          <label htmlFor="query">Title</label>
          <input
            id="query"
            type="text"
            placeholder="Enter title"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.input}
          />

          <label htmlFor="author">Author</label>
          <input
            id="author"
            type="text"
            placeholder="Enter author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className={styles.input}
          />

          <label htmlFor="category">Category</label>
          <input
            id="category"
            type="text"
            placeholder="Filter by category..."
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={styles.input}
          />

          <label htmlFor="tag">Tag</label>
          <input
            id="tag"
            type="text"
            placeholder="Enter tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className={styles.input}
          />

          <label htmlFor="available">Available</label>
          <select
            id="available"
            value={available}
            onChange={(e) => setAvailable(e.target.value)}
            className={styles.select}
          >
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {errorMsg && <p className={styles.error}>{errorMsg}</p>}

        <div className={styles.results}>
          {results.length > 0 && (
            <p className={styles.resultCount}>
              {results.length} result{results.length > 1 ? 's' : ''} found
            </p>
          )}

          {results.length > 0 ? (
            results.map((book) => (
              <Link to={`/book/${book.id}`} key={book.id} className={styles.bookCard}>
                <img
                  src={
                    book.cover_image
                      ? `http://127.0.0.1:8000${book.cover_image}`
                      : '/default_cover.jpg'
                  }
                  alt={book.title}
                  className={styles.coverImage}
                />
                <h3>{book.title}</h3>
                <p><strong>Author:</strong> {book.author}</p>
                <p><strong>Category:</strong> {book.category}</p>
                <p><strong>ISBN:</strong> {book.isbn}</p>
              </Link>
            ))
          ) : (
            searched && <p className={styles.noResult}>No result found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Search;