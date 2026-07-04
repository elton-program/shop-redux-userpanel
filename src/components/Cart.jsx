import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "../App.css";
import { Link, useNavigate } from "react-router-dom";
import {
  incrementCount,
  decrementCount,
  CartMinus,
  setGuestMod,
} from "../features/CartSlice";
import Log from "./Log";
const Cart = () => {
  const wishlist = useSelector((state) => state.wishlist.wishlist);
  const cart = useSelector((state) => state.cart.cart);
  const guestMod = useSelector((state) => state.cart.guestMod);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const obshiy = cart.reduce((sum, item) => sum + item.price * item.count, 0);
  const SotibOlish = () => {
    if (cart.length) {
      if (guestMod) {
        localStorage.removeItem("token");
        localStorage.setItem("olindi", "true");
        navigate("/log");
      } else {
        navigate("/olish");
      }
    } else {
      alert("mahsulot yoq");
      return;
    }
  };
  const handleLog = () => {
    localStorage.removeItem("token");
    dispatch(setGuestMod(true));
  };
  return (
    <div>
      <div className="wrap-nav">
        <div className="navbar">
          <Link className="text" to="/">
            Home
          </Link>
          <div className="bl">
            <Link className="text" to="/wishlist">
              <span>🤍({wishlist.length})</span>
            </Link>
            <Link className="text" to="/cart">
              <span>🛒({cart.length})</span>
            </Link>
            {localStorage.getItem("token") && !guestMod ? (
              <button className="lg" onClick={handleLog}>
                Log Out
              </button>
            ) : (
              <button className="lg">
                <Link to="/log">Register</Link>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="cart-wr">
        <div className="carts">
          {cart.length === 0 ? (
            <h2 className="af">Mahsulot yoq</h2>
          ) : (
            cart.map((item) => (
              <div className="mini" key={item.id}>
                <div className="img-wrap">
                  <img className="im" src={item.image} alt="" />
                </div>
                <h2>{item.title}</h2>
                <p>Price: {item.price}</p>
                <p>Count: {item.count}</p>
                <div className="display2">
                  <button
                    className="btn"
                    onClick={() => dispatch(incrementCount(item.id))}
                  >
                    +
                  </button>
                  <button
                    className="btn"
                    onClick={() => dispatch(decrementCount(item.id))}
                  >
                    -
                  </button>
                </div>
                <button
                  className="btn2"
                  onClick={() => dispatch(CartMinus(item.id))}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 ? (
          <div className="room">
            <button
              className="sotib btn1"
              onClick={() => {
                SotibOlish();
              }}
            >
              Sotib olish ! {obshiy}$
            </button>
          </div>
        ) : null}
      </div>
      <div className="shop p">
        <div className="footer">
          <div className="m1">
            <h1>Shop</h1>
          </div>
          <div className="m1">
            <p className="mnogo">
              Home
              <br />
              <br />
              Product
              <br />
              <br />
              Blog
              <br />
              <br />
              Pricing
              <br />
              <br />
              Testimonials
              <br />
              <br />
              Contact Us
            </p>
          </div>
          <div className="m1">
            <p className="mnogo">
              Delivery Information
              <br />
              <br />
              Privacy Policy
              <br />
              <br />
              Terms & Condition
              <br />
              <br />
              Search Terms
              <br />
              <br />
              Order & Return
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cart;
