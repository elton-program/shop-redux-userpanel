import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "../App.css";
import {
  incrementCount,
  decrementCount,
  CartMinus,
} from "../features/CartSlice";
const Cart = () => {
  const cart = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();
  return (
    <div>
      <div className="wrap-nav">
        <div className="navbar">
          <Link to="/">Home</Link>
          <Link to="/cart">Korzinga</Link>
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

        <div className="room">
          <button className="sotib btn1">Sotib olish !</button>
        </div>
      </div>
      <div className="shop p">
        <h1 className="t">Footer</h1>
      </div>
    </div>
  );
};
export default Cart;
