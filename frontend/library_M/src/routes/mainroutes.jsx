
import { Routes, Route } from "react-router-dom";

// Importing pages
import Home from "@/Components/pages/Home";
import Library from "@/Components/pages/Library";
// import Profile from "@/Components/pages/Profile";
import Addbooks from "@/Components/pages/Addbooks";
import Search from "@/Components/pages/Search";
import Bookdetails from "../Components/pages/Bookdetails";

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/library" element={<Library />} />
      {/* <Route path="/profile" element={<Profile />} /> */}
      <Route path="/add" element={<Addbooks />} />
      <Route path="/search" element={<Search />} />
      <Route path="/book/:id" element={<Bookdetails />} />


    </Routes>
  );
};

export default MainRoutes;
