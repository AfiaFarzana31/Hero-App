import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "../Components/Loader";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router";

const MainLayout = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 500); // simulate delay
    return () => clearTimeout(timeout);
  }, [location]);

  return (
    <div>
      <Navbar />
      {loading && <Loader />}
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
