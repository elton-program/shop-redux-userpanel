import axios from "axios";
import { useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
const Log = () => {
  const orgname = "user",
    orgpass = "user1234";
  const navigate = useNavigate();
  const [username, setUsername] = useState("user");
  const [password, setPassword] = useState("user1234");
  const [load, setload] = useState(false);
  const handle = (e) => {
    setUsername(e.target.value.trim());
  };
  const handleP = (e) => {
    setPassword(e.target.value.trim());
  };
  const handleSub = (e) => {
    e.preventDefault();
    setload(true);
    if (username === orgname && password === orgpass) {
      setload(false);
      localStorage.setItem("token", "nimadir-213-123123");
      navigate("/");
    } else {
      alert("Login yoki parol xato");
      console.log(error);
      setload(false);
    }
  };
  return (
    <div>
      <form className="div" onSubmit={handleSub}>
        <input
          type="text"
          className="search"
          placeholder="username"
          value={username}
          onChange={handle}
        />
        <input
          type="password"
          className="text"
          placeholder="password"
          value={password}
          onChange={handleP}
        />
        <button type="submit">
          {load ? "Yuborilmoqda . . ." : "Yuborish"}
        </button>
      </form>
    </div>
  );
};

export default Log;
