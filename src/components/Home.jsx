import React, { useEffect, useState } from "react";
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from "../features/ProductSlice";
import "../App.css";
import Swiper from "../swiper/Swiper";
import { data, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import {
  addToCart,
  incrementCount,
  decrementCount,
  setGuestMod,
} from "../features/CartSlice";
import { wish } from "../features/WishlistSlice";
import SwiperNew from "./swiper/SwiperNew";
const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cart);
  const guestMod = useSelector((state) => state.cart.guestMod);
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
    const token = localStorage.getItem("token");
    if (!token) {
      dispatch(setGuestMod(true));
    } else {
      dispatch(setGuestMod(false));
    }
  }, [dispatch]);
  useEffect(() => {
    if (product) {
      setFakeData(product);
    }
  }, [product]);
  const finder = (id) => {
    const result = product.filter((item) => item.categoryId == id);
    setFakeData(result);
  };
  const handleLog = () => {
    localStorage.removeItem("token");
    dispatch(setGuestMod(true));
  };
  if (isLoading)
    return (
      <div>
        <div
          style={{
            backgroundColor: "#ebebeb",
            width: "95%",
            margin: "10px auto 0",
          }}
        >
          <Skeleton height={24} count={5} width={"100%"} />
        </div>
        <div
          style={{
            backgroundColor: "#ebebeb",
            width: "95%",
            margin: "50px auto 0",
          }}
        >
          <Skeleton height={24} count={20} width={"100%"} />
        </div>
        <div
          style={{
            backgroundColor: "#ebebeb",
            width: "95%",
            margin: "50px auto 0",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              backgroundColor: "#ebebeb",
              width: "20%",
            }}
          >
            <Skeleton height={24} count={8} width={"100%"} />
          </div>
          <div
            style={{
              backgroundColor: "#ebebeb",
              width: "20%",
            }}
          >
            <Skeleton height={24} count={8} width={"100%"} />
          </div>
          <div
            style={{
              backgroundColor: "#ebebeb",
              width: "20%",
            }}
          >
            <Skeleton height={24} count={8} width={"100%"} />
          </div>
          <div
            style={{
              backgroundColor: "#ebebeb",
              width: "20%",
            }}
          >
            <Skeleton height={24} count={8} width={"100%"} />
          </div>
        </div>
      </div>
    );
  if (isError) return <h1>{error.message}</h1>;
  if (isSuccess)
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
        <div>
          <div style={{height:"400px"}}>
            {/* <Swiper /> */}
            <SwiperNew />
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
                  <div>
                    <h2>{p?.title}</h2>
                    <p>Rating: {p?.rating}</p>
                    <p>Price: {p?.price}</p>
                    <p>Review-Count: {p?.reviewCount}</p>
                  </div>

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
                        padding: "5px 12px",
                      }}
                      onClick={() => dispatch(wish(p))}
                    >
                      {isLiked ? "❤️" : "🤍"}
                    </button>
                  </div>
                </div>
              );
            })}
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
      </div>
    );
};

export default Home;
