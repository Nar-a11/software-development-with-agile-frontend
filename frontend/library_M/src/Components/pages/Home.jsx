import Navbar from '../NavBar/Navbar';
import styles from './Home.module.css';

const Home = () => {
  return (
    <>
      <Navbar />
      <div className={styles.home}>
        <header className={styles.header}>
          <h1>📚 Curiosity Corner</h1>
          <p>Your gateway to organized reading and joyful book discovery</p>
        </header>

        <section className={styles.features}>
          <h2>✨ Features</h2>
          <div className={styles.cards}>
            <div className={styles.card}>
              <h3>📖 Explore Library</h3>
              <p>Browse all available books by title, author, or category. Click any card to view full details.</p>
            </div>
            <div className={styles.card}>
              <h3>➕ Add New Books</h3>
              <p>Expand your collection with a simple form. Upload cover images and descriptions with ease.</p>
            </div>
            <div className={styles.card}>
              <h3>🔍 Smart Search</h3>
              <p>Find books using filters like title, author, tags, and availability. Precision meets simplicity.</p>
            </div>
          </div>
        </section>

        <section className={styles.quote}>
          <blockquote>
            “A library is not a luxury but one of the necessities of life.”
          </blockquote>
        </section>

        <footer className={styles.footer}>
          <p>Made with ❤️ by a passionate learner</p>
        </footer>
      </div>
    </>
  );
};

export default Home;