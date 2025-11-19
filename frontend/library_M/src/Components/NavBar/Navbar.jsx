import { useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleClick = (value = "") => navigate(`/${value}`);

  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>Library Management</h1>
      <ul className={styles.navList}>
        <li onClick={() => handleClick("")}>Home</li>
        <li onClick={() => handleClick("library")}>Library</li>
        <li onClick={() => handleClick("search")}>Search</li>
        <li onClick={() => handleClick("add")}>Add Book</li>
        {/* <li onClick={() => handleClick("bookdetails")}>Book Details</li> */}

        {/* <li onClick={() => handleClick("profile")}>Profile</li> */}
      </ul>
    </nav>
  );
};

export default Navbar;
