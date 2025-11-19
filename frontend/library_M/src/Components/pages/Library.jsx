import React from 'react';
import Cards from '@/cards/Cards';
import Navbar from '../NavBar/Navbar';
import styles from './Library.module.css';

const Library = () => {
  return (
    <>
      <Navbar />
      <div className={styles.libraryPage}>
        <h1 className={styles.title}>📚 Library Management</h1>
        <Cards />
      </div>
    </>
  );
};

export default Library;