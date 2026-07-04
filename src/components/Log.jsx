import axios from "axios";
import { useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setGuestMod } from "../features/CartSlice";
import toast, { Toaster } from "react-hot-toast";

const Log = () => {
  const guestMod = useSelector((state) => state.cart.guestMod);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const olindi = localStorage.getItem("olindi") === "true";

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [load, setload] = useState(false);

  const api = "http://localhost:5000";
  const handleE = (e) => {
    setEmail(e.target.value.trim());
  }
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
    if (!username || !password || !email) {
      toast.error("Barcha maydonlarni to'ldiring");
      return;
    }
    setload(true);
    axios
      .post(`${api}/register`, {
        username: username,
        email: email,
        password: password,
      })
      .then((res) => {
        setload(false);
        const token = res.data.accessToken;
        localStorage.setItem("token", token);
        dispatch(setGuestMod(false));
        if (olindi) {
          localStorage.removeItem("olindi");
          navigate("/cart")
        }
        navigate("/");
      })
      .catch((error) => {
        setload(false);
        toast.error("Royxatdan otishda xatolik yuz berdi!");
      });
  };
  return (
    <div className="div2">
      <Toaster position="top-center" reverseOrder={false} />
      <form className="div" onSubmit={handleSub}>
        <input type="text"
        className="inp"
        placeholder="username"
        value={username}
        onChange={handle}
        />
        <input
          type="text"
          className="inp"
          placeholder="email"
          value={email}
          onChange={handleE}
        />
        <input
          type="password"
          className="inp"
          placeholder="password"
          value={password}
          onChange={handleP}
        />
        <button
          className="btn-log"
          type="submit"
          disabled={load}
        >
          Registrate
        </button>
      </form>
    </div>
  );
};

export default Log;
