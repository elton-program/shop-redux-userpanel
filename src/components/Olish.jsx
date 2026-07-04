import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Olish = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  };
  return (
    <div className="div2">
      <div className="div">
        <button className="button" onClick={handleClick}>
          <p className="a">Naht Tolov</p>
        </button>
        <button className="button">
          <a className="a" href="https://click.uz/ru">
            Click bilan tolovni bajarish
          </a>
        </button>
        <button className="button">
          <a className="a" href="https://payme.uz/home/main">
            Payme bilan tolovni bajarish
          </a>
        </button>
      </div>
    </div>
  );
};

export default Olish;
