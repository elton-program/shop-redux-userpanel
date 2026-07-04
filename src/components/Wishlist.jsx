import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ochirish } from "../features/WishlistSlice";
import {
  addToCart,
  incrementCount,
  decrementCount,
  setGuestMod,
} from "../features/CartSlice";
import "../App.css";
const Wishlist = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart);
  const guestMod = useSelector((state) => state.cart.guestMod);
  const wishlist = useSelector((state) => state.wishlist.wishlist);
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
          {wishlist.length === 0 ? (
            <h1 className="af">Sizga yoqqan mahsulotlar yoq</h1>
          ) : (
            wishlist.map((item) => {
              const inCart = cart?.find((item2) => item2.id === item.id);
              return (
                <div className="mini" key={item.id}>
                  <div className="img-wrap">
                    <img
                      className="im"
                      src={item.image}
                      alt={item.title}
                      width={150}
                    />
                  </div>
                  <h2>{item.title}</h2>
                  <p>Price: {item.price}</p>
                  <p>Rating: {item.rating}</p>
                  {inCart ? <p>Count: {inCart.count}</p> : null}
                  <div
                    className="display2"
                    style={{ gap: "10px", marginTop: "10px" }}
                  >
                    {!inCart ? (
                      <button
                        className="btn b"
                        onClick={() => dispatch(addToCart(item))}
                      >
                        Add To Basket
                      </button>
                    ) : (
                      <div className="display2" style={{ gap: "5px" }}>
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
                    )}
                    <button
                      className="btn"
                      onClick={() => dispatch(ochirish(item.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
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

export default Wishlist;
