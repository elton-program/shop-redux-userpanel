import React, { useEffect, useState } from "react";
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from "../features/ProductSlice";
import "../App.css";
import Swiper from "../swiper/Swiper";
import { data } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart, incrementCount, decrementCount } from "../features/CartSlice";
import { wish } from "../features/WishlistSlice";
const Home = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart);
  const wishlist = useSelector((state) => state.wishlist.wishlist);
  const {
    data: product,
    isError,
    isLoading,
    isSuccess,
    error,
  } = useGetProductsQuery();
  const { data: categories } = useGetCategoriesQuery();
  const [fakeData, setFakeData] = useState([]);
  useEffect(() => {
    if (product) {
      setFakeData(product);
    }
  }, [product]);
  const finder = (id) => {
    const result = product.filter((item) => item.categoryId == id);
    setFakeData(result);
  };
  if (isLoading) return <h1>Loading......</h1>;
  if (isError) return <h1>{error.message}</h1>;
  if (isSuccess)
    return (
      <div>
        <div className="wrap-nav">
          <div className="navbar">
            <Link to="/">Home</Link>
            <div className="bl">
              <Link to="/wishlist">❤️({wishlist.length})</Link>
              <Link to="/cart">🛒({cart.length})</Link>
            </div>
          </div>
        </div>
        <div>
          <div>
            <Swiper />
          </div>
          <div className="categor">
            {categories?.map((p) =>
              p ? (
                <div
                  className="mi"
                  key={p?.id}
                  onClick={() => {
                    finder(p?.id);
                  }}
                >
                  <h1 className="h1">{p?.icon}</h1>
                  <h3>{p?.name}</h3>
                </div>
              ) : null,
            )}
          </div>
          <div className="wrap">
            {fakeData?.map((p) => {
              if (!p) return null;
              const isLiked = !!wishlist?.find((item) => item.id === p.id);
              const inCart = cart?.find((item) => item.id === p.id);
              return (
                <div className="mini" key={p?.id}>
                  <div className="img-wrap">
                    <img src={p?.image} className="im" width={149} alt="" />
                  </div>
                  <h2>{p?.title}</h2>
                  <p>Rating: {p?.rating}</p>
                  <p>Price: {p?.price}</p>
                  <p>Review-Count: {p?.reviewCount}</p>
                  {inCart ? <p>Count: {inCart.count}</p> : null}
                  <div
                    className="display2"
                    style={{ gap: "10px", margin: "10px 0" }}
                  >
                    {!inCart ? (
                      <button
                        className="btn b"
                        onClick={() => dispatch(addToCart(p))}
                      >
                        Add To Basket
                      </button>
                    ) : (
                      <div className="display2">
                        <button
                          className="btn"
                          onClick={() => dispatch(incrementCount(p.id))}
                        >
                          +
                        </button>
                        <button
                          className="btn"
                          onClick={() => dispatch(decrementCount(p.id))}
                        >
                          -
                        </button>
                      </div>
                    )}

                    <button
                      className="btn"
                      style={{
                        background: isLiked ? "red" : "#ccc",
                        color: "white",
                        padding: "5px 12px",
                      }}
                      onClick={() => dispatch(wish(p))}
                    >
                      {isLiked ? "🤍" : "❤️"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="shop p">
            <div className="footer">
              <div class="m1">
                <h1>Shop</h1>
              </div>
              <div class="m1">
                <p class="mnogo">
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
              <div class="m1">
                <p class="mnogo">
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
      </div>
    );
};

export default Home;
