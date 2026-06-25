import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { ochirish } from "../features/WishlistSlice";
import { addToCart } from "../features/CartSlice";
import "../App.css";
const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.wishlist);
  return (
    <div>
      <div className="wrap-nav">
        <div className="navbar">
          <Link to="/">Home</Link>
          <Link to="/wishlist">❤️</Link>
          <Link to="/cart">🛒</Link>
        </div>
      </div>

      <div className="cart-wr">
        <div className="carts">
          {wishlist.length === 0 ? (
            <h1 className="af">Sizga yoqqan mahsulotlar yoq</h1>
          ) : (
            wishlist.map((item) => (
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

                <div
                  className="display2"
                  style={{ gap: "10px", marginTop: "10px" }}
                >
                  <button
                    className="btn b"
                    onClick={() => dispatch(addToCart(item))}
                  >
                    Add To Basket
                  </button>
                  <button
                    className="btn"
                    onClick={() => dispatch(ochirish(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="shop p" style={{ marginTop: "50px" }}>
        <h1 className="t">Footer</h1>
      </div>
    </div>
  );
};

export default Wishlist;
