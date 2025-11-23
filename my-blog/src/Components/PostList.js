import { useEffect, useState } from "react";
import axios from "axios";
import postsLocal from "../data/posts";
import "./PostList.css";

export default function PostList() {

  const [posts, setPosts] = useState(postsLocal);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:3001/api/posts");

        // ⭐ Merge data cũ và data API
        const merged = [
          ...postsLocal,
          ...res.data.map((p) => ({
            id: p.id,
            title: p.title,
            excerpt: p.content ? p.content.substring(0, 120) + "..." : "",
            author: p.authorId,
            date: new Date(p.createdAt).toLocaleDateString("vi-VN"),
            readTime: "2 phút",
            views: 0,
            likes: 0,
            image: "/images/bun-cha-ha-noi.jpeg", // Nếu post chưa có ảnh
            ...p
          }))
        ];

        setPosts(merged);
      } catch (err) {
        console.error("Lỗi tải bài viết:", err);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="container mb-5">
      {posts.map(post => (
        <div className="row post-item mb-4 pb-4" key={post.id}>
          
          <div className="col-md-6">
            <img src={post.image} className="w-100 post-img" />
          </div>

          <div className="col-md-6 d-flex flex-column justify-content-center">
            <div className="text-muted small">
              {post.author} • {post.date} • {post.readTime}
            </div>

            <h3 className="post-title mt-2">{post.title}</h3>

            <p className="post-excerpt">{post.excerpt}</p>

            <div className="d-flex justify-content-between mt-3">
              <span className="text-muted">{post.views} views</span>
              <span>❤️ {post.likes}</span>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
}
