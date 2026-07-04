import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useGetBannersQuery } from "../../features/ProductSlice";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./swiper.css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const Responsive = () => {
  const { data: product, isLoading, isError, error } = useGetBannersQuery();


  if (isError) return <h1>{error.message}</h1>;

  return (
    <>
      <Swiper
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {product?.map((p) => (
          <SwiperSlide
            className="swiper"
            key={p.id}
            style={{
              backgroundImage: `url(${p.image})`,
              backgroundSize: "cover",
              height: "400px",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "end",
              alignItems: "center",
              paddingBottom: "20px",
              color: "white",
              textShadow: "1px 1px 2px black",
            }}
          >
            <h2>{p.title}</h2>
            <h3>{p.subtitle}</h3>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};
export default Responsive;