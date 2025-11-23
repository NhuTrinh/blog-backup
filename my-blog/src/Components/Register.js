import React, { useState } from "react"; 
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import './Register.css'; // CSS riêng cho đăng ký
import { toast } from 'react-toastify';

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  // Kiểm tra đơn giản (có thể mở rộng)
  if (!username || !password) {
    alert("Vui lòng điền đầy đủ thông tin!");
    return;
  }

  try {
    // Gọi API đăng ký
    const res = await axiosClient.post("/auth/register", {
      username,
      password
    });

    // Nếu API trả về token, lưu vào localStorage
    if (res.data.token) {
      localStorage.setItem("token", res.data.token);
    }

    toast.success("Đăng ký thành công!");
    // Điều hướng về login hoặc home
    navigate("/login");

  } catch (err) {
    console.error(err);
    // Nếu API trả về lỗi (ví dụ: email đã tồn tại)
    if (err.response && err.response.data && err.response.data.message) {
      alert(err.response.data.message);
    } else {
      toast.error("Có lỗi xảy ra. Vui lòng thử lại!");
    }
  }
};

  return (
    <div className="register-page">

      {/* Banner */}
      <div className="register-banner text-center">
        <h1>FoodieBlog</h1>
        <p>Tham gia cộng đồng khám phá ẩm thực!</p>
      </div>

      {/* Form đăng ký */}
      <div className="container register-form p-4 shadow-sm rounded">
        <h2 className="mb-4 text-center">Đăng ký</h2>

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

          <button type="submit" className="btn btn-warning w-100">Đăng ký</button>
        </form>

        <p className="mt-3 text-center">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
}
