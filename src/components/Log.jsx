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
    const [password, setPassword] = useState("");
    const [load, setload] = useState(false);

    const api = "http://localhost:5000";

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

    const Reg = () => {
      if (!username || !password) {
        toast.error("Email yoki parolni kiriting !!!");
        return;
      }
      setload(true);
      axios
        .post(`${api}/register`, {
          email: username,
          password: password,
        })
        .then((res) => {
          setload(false);
          toast.success("Royxatdan otdingiz!");
          const token = res.data.accessToken;
          localStorage.setItem("token", token);
          if (olindi) {
            dispatch(setGuestMod(false));
            localStorage.removeItem("olindi");
          }
          navigate("/");
        })
        .catch((error) => {
          setload(false);
          toast.error("Royxatdan otishda xatolik yuz berdi!");
        });
    };

    const handleSub = (e) => {
      e.preventDefault();
      if (!username || !password) {
        return;
      }
      setload(true);
      axios
        .post(`${api}/login`, {
          email: username,
          password: password,
        })
        .then((res) => {
          setload(false);
          const token = res.data.accessToken;
          localStorage.setItem("token", token);
          if (olindi) {
            dispatch(setGuestMod(false));
            localStorage.removeItem("olindi");
            toast.success("Yangi tolovlar bilan!!!!!");
          }
          navigate("/");
        })
        .catch((error) => {
          setload(false);
          toast.error("Xatolik yuz berdi!");
        });
    };

    return (
      <div className="div2">
        <Toaster position="top-center" reverseOrder={false} />
        <form className="div" onSubmit={handleSub}>
          <input
            type="text"
            className="inp"
            placeholder="email"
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
          <button
            className="btn-log"
            type="submit"
            disabled={load}
            onClick={() => {
              Reg();
            }}
          >
            Registrate
          </button>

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
