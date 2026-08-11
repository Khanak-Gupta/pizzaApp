import { Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import ScrollToTop from "../../ScrollToTop";
import "./RootLayout.css"
const RootLayout = () => {
  return (
    <>
    <ScrollToTop/>
      <Navbar />

      <main>
              <Outlet />

      </main>
      <Footer/>
    </>
  );
};

export default RootLayout;