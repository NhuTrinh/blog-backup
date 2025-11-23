const Post = require("../models/Post");

// Tạo bài viết mới
exports.createPost = async (req, res) => {
  try {
    const { title, content, authorId } = req.body;

    // Validate mandatory fields
    if (!title || !content) {
      return res.status(400).json({ message: "Vui lòng điền đầy đủ thông tin bài viết" });
    }

    const post = await Post.create({
      title,
      content,
      authorId: authorId || "Admin" // nếu không truyền authorId mặc định là Admin
    });

    res.status(201).json({ message: "Tạo bài viết thành công!", post });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server khi tạo bài viết", error: err.message });
  }
};

// Lấy tất cả bài viết
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({ order: [["createdAt", "DESC"]] });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server khi lấy bài viết" });
  }
};
