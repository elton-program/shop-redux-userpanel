import { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Log from "../components/Log";
import Home from "../components/Home";
import Cart from "../components/Cart";
import Wishlist from "../components/Wishlist";
import Olish from "../components/Olish";
import None from "../components/None";
const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/log" element={<Log />} />
      <Route path="*" element={<None />} />
      <Route path="/olish" element={<Olish />} />
    </Routes>
  );
};
export default Router;
