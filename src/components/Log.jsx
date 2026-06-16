import axios from "axios";
import { useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setGuestMod } from "../features/CartSlice";
const Log = () => {
  const guestMod = useSelector((state) => state.cart.guestMod);
  const dispatch = useDispatch();
  const orgname = "user",
    orgpass = "user1234";
  const navigate = useNavigate();
  const olindi = localStorage.getItem("olindi") === "true";
  const [repeat, setRepeat] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [load, setload] = useState(false);
  const handle = (e) => {
    setUsername(e.target.value.trim());
  };
  const handleP = (e) => {
    setPassword(e.target.value.trim());
  };
  const Guest = () => {
    dispatch(setGuestMod(true));
    localStorage.setItem("token", "nimadir-213-123123");
    navigate("/");
  };
  const handleSub = (e) => {
    e.preventDefault();
    setload(true);
    if (username && password) {
      if (username === orgname && password === orgpass) {
        setload(false);
        localStorage.setItem("token", "nimadir-213-123123");
        if (olindi) {
          dispatch(setGuestMod(false));
          localStorage.removeItem("olindi");
          alert("Yangi tolovlar bilan tabriklaymiz 😊");
        }
        navigate("/");
      } else {
        setload(false);
        alert("Login yoki parol xato");
      }
    } else {
      alert("Malumot kiriting");
      setload(false);
    }
  };
  return (
    <div className="div2">
      <form className="div" onSubmit={handleSub}>
        <input
          type="text"
          className="inp"
          placeholder="username"
          value={username}
          onChange={handle}
        />
        <input
          type="password"
          className="inp"
          placeholder="password"
          value={password}
          onChange={handleP}
        />
        <button className="btn-log" type="submit">
          {load ? "Yuborilmoqda . . ." : "Yuborish"}
        </button>
        {repeat ? (
          <button
            className="btn-log"
            type="button"
            onClick={() => {
              alert(
                "Your username = user                                                                           Your password = user1234",
              );
            }}
          >
            Reapeat Data
          </button>
        ) : null}
        {!repeat ? (
          <button
            className="btn-log"
            type="button"
            onClick={() => {
              setRepeat(true);
              alert(
                "Your username = user                                                                           Your password = user1234",
              );
            }}
          >
            Registrate(Get data)
          </button>
        ) : null}

        {!olindi ? (
          <button type="button" className="btn-log" onClick={Guest}>
            Guest Mode
          </button>
        ) : null}
      </form>
    </div>
  );
};

export default Log;
