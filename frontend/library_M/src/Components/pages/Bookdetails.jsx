import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../NavBar/Navbar';
import styles from './Bookdetails.module.css';

const Bookdetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/books/${id}/`);
        const data = await response.json();
        setBook(data);
      } catch (error) {
        console.error('Error fetching book:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) return <p className={styles.loading}>Loading book details...</p>;
  if (!book) return <p className={styles.error}>Book not found.</p>;

  return (
    <>
      <Navbar />
      <div className={styles.detailsContainer}>
        <img
          src={
            book.cover_image
              ? book.cover_image.startsWith('http')
                ? book.cover_image
                : `http://127.0.0.1:8000${book.cover_image}`
              : 'https://via.placeholder.com/250x350?text=No+Image'
          }
          alt={book.title}
          className={styles.cover}
        />
        <div className={styles.info}>
          <h2>{book.title}</h2>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Category:</strong> {book.category}</p>
          <p><strong>ISBN:</strong> {book.isbn}</p>
          <p><strong>Available Copies:</strong> {book.available_copies}</p>
          <p><strong>Tags:</strong> {book.tags || 'None'}</p>
          <p><strong>Description:</strong> {book.description || 'No description provided.'}</p>
          <button onClick={() => navigate('/library')} className={styles.backButton}>
            ← Back to Library
          </button>
        </div>
      </div>
    </>
  );
};

export default Bookdetails;