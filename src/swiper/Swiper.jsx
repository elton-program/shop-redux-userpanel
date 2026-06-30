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
        <SwiperSlide className="swiper" key={p.id} style={{ backgroundImage: `url(${p.image})`, backgroundSize: "cover" , height: "400px",width: "100%", display: "flex", flexDirection: "column", justifyContent: "end", alignItems: "center",paddingBottom: "20px", color: "white", textShadow: "1px 1px 2px black" }}>
          <h2>{p.title}</h2>
          <h3>{p.subtitle}</h3>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Responsive;