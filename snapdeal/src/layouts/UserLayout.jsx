import { Outlet } from "react-router";
import Navbar from "../components/user/Navbar.jsx";
import Footer from "../components/user/Footer.jsx";

// Navbar and Footer wrap every shopping page (home, cart, payment, profile...).
// Login and Register are outside this layout so they stay full-screen.
const UserLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default UserLayout;
