import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "../App.css"
import { useGetBannersQuery } from "../features/ProductSlice";

const Responsive = () => {
  const { data: product, isLoading, isError, error } =
    useGetBannersQuery();

  if (isLoading) return <h1>Loading...</h1>;

  if (isError) return <h1>{error.message}</h1>;

  return (
    <Swiper
      slidesPerView={1}
    >
      {product?.map((p) => (
        <SwiperSlide className="swiper" key={p.id}>
          <img width={800} src={p.image} className="img" alt={p.title} />
          <h2>{p.title}</h2>
          <h3>{p.subtitle}</h3>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Responsive;