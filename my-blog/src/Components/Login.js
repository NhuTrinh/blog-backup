import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import './Login.css'; // CSS mới
import { toast } from 'react-toastify';

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post("/auth/login", { username, password });
      localStorage.setItem("token", res.data.token);
       setTimeout(() => {
      navigate("/create-post");
    }, 1000);
      toast.success("Đăng nhập thành công!"); // popup đẹp
      navigate("/home"); 
    } catch (err) {
      console.log(err);
      toast.error("Sai username hoặc password!");
    }
  };

  return (
    <div className="login-page">
      
      {/* Banner / hình nền */}
      <div className="login-banner text-center">
        
      </div>

      {/* Form login */}
      <div className="container login-form p-4 shadow-sm rounded">
        <h2 className="mb-4 text-center">Đăng nhập</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3 position-relative">
            <label htmlFor="username" className="form-label">Username</label>
            <span className="input-icon"><i className="bi bi-person-fill"></i></span>
            <input
              type="text"
              className="form-control ps-5"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Nhập username"
              required
            />
          </div>

          <div className="mb-3 position-relative">
            <label htmlFor="password" className="form-label">Mật khẩu</label>
            <span className="input-icon"><i className="bi bi-lock-fill"></i></span>
            <input
              type="password"
              className="form-control ps-5"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu"
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100">Đăng nhập</button>
        </form>

        <p className="mt-3 text-center">
          Chưa có tài khoản? <Link to="/">Quay về Home</Link>
        </p>
      </div>
    </div>
  );
}
