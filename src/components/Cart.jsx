import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "../App.css";
const Cart = () => {
  const cart = useSelector((state) => state.cart.cart);
  return (
    <div>
      <div className="wrap-nav">
        <div className="navbar">
          <Link to="/">Home</Link>
          <Link to="/cart">Korzinga</Link>
        </div>
      </div>
      <div className="cart-wr">
        {cart.length === 0 ? (
          <h2 className="af">Mahsulot yoq</h2>
        ) : (
          cart.map((item) => (
            <div className="mini" key={item.id}>
              <div className="img-wrap">
                <img className="im" src={item.image}  alt="" />
              </div>
              <h2>{item.title}</h2>
              <p>Price: {item.price}</p>
            </div>
          ))
        )}
      </div>
      <div className="shop p">
        <h1 className="t">Footer</h1>
      </div>
    </div>
  );
};

export default Cart;
