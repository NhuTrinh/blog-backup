import React, { useState } from "react";
import axios from "axios";
import "./CreatePost.css";
import bg from "../assest/nen.jpeg";
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: "",
        content: "",
        authorId: "2",
    });


    const handleLogout = () => {
        // Xoá token hoặc trạng thái login, ví dụ:
        localStorage.removeItem("token");
        toast.info("Đã đăng xuất");
        navigate("/");
    };

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:3001/api/posts", form);
            toast.success("Tạo bài viết thành công!");
            setForm({ title: "", content: "", authorId: "Admin" });
        } catch (err) {
            console.error(err);
            toast.error("Tạo bài viết thất bại");

        }
    }

    return (
        <div
            className="create-post-wrapper"
            style={{
                backgroundImage: `url(${bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
            }}
        >
            {/* Nút log out góc trên phải */}
            <button
                className="btn btn-danger btn-sm"
                onClick={handleLogout}
                style={{
                    position: "absolute",
                    top: "20px",
                    right: "20px",
                    zIndex: 10,
                }}
            >
                Log out
            </button>
            <div className="create-post-card">



                <h2 className="text-center mb-4" style={{ color: "green", fontWeight: "bold" }}>Tạo bài viết mới</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label" style={{ color: "green", fontWeight: "bold" }}>Tiêu đề</label>
                        <input
                            type="text"
                            className="form-control form-control-lg"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Nhập tiêu đề bài viết..."
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" style={{ color: "green", fontWeight: "bold" }}>Nội dung</label>
                        <textarea
                            className="form-control"
                            rows="6"
                            name="content"
                            value={form.content}
                            onChange={handleChange}
                            placeholder="Nhập nội dung bài viết..."
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="btn btn-success w-100 btn-lg">
                        Đăng bài
                    </button>
                </form>
            </div>
        </div>
    );
}
