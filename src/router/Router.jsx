import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Log from "../components/Log";
import Home from "../components/Home";
import Cart from "../components/Cart";
import Wishlist from "../components/Wishlist";
const Router = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);
  return (
    <Routes>
      {token ? (
        <>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </>
      ) : (
        <Route path="/login" element={<Log />} />
      )}
    </Routes>
  );
};
export default Router;
