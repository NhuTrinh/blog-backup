const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

// POST /api/posts -> tạo bài viết
router.post("/", postController.createPost);

// GET /api/posts -> lấy danh sách bài viết
router.get("/", postController.getPosts);

module.exports = router;
