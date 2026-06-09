import React, { useEffect, useState } from "react";
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from "../features/ProductSlice";
import "../App.css";
import Swiper from "../swiper/Swiper";
import { data } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../features/CartSlice";
const Home = () => {
  const dispatch = useDispatch();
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
    setFakeData(
      product.map((item, index) => (item.categoryId == id ? item : null)),
    );
  };
  if (isLoading) return <h1>Loading......</h1>;
  if (isError) return <h1>{error.message}</h1>;
  if (isSuccess)
    return (
      <div>
        <div className="wrap-nav">
          <div className="navbar">
            <Link to="/">Home</Link>
            <Link to="/cart">Korzinga</Link>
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
            {fakeData?.map((p) =>
              p ? (
                <div className="mini" key={p?.id}>
                  <div className="img-wrap">
                    <img src={p?.image} className="im" width={149} alt="" />
                  </div>
                  <h2>{p?.title}</h2>
                  <p>Rating: {p?.rating}</p>
                  <p>Price: {p?.price}</p>
                  <p>Review-Count: {p?.reviewCount}</p>
                </div>
              ) : null,
            )}
          </div>
          <h1 className="h">All Products</h1>
          <div className="wrap">
            {product?.map((p) =>
              p ? (
                <div className="mini" key={p?.id}>
                  <div className="img-wrap">
                    <img src={p?.image} className="im" alt="" />
                  </div>
                  <h2>{p?.title}</h2>
                  <p>Rating: {p?.rating}</p>
                  <p>Price: {p?.price}</p>
                  <p>Review-Count: {p?.reviewCount}</p>
                  <div className="display">
                    <p>Korzinkaga: </p>
                    <button
                      onClick={() => {
                        dispatch(addToCart(p));
                      }}
                    >
                      ❤️
                    </button>
                  </div>
                </div>
              ) : null,
            )}
          </div>
          <div className="shop p">
            <h1 className="t">Footer</h1>
          </div>
        </div>
      </div>
    );
};

export default Home;
