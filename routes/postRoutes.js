import express from "express";
import * as postController from "../controllers/postController.js";

const router = express.Router();

// View Routes
router.get("/", postController.getAllPosts);
router.get("/create", postController.renderCreateForm);
router.get("/:id", postController.getPostById);
router.get("/:id/edit", postController.renderEditForm);

// Form Action Routes
router.post("/", postController.createPost);
router.post("/:id/update", postController.updatePost);
router.post("/:id/delete", postController.deletePost);

// API Routes
router.get("/api/posts", postController.getAllPosts);
router.get("/api/posts/:id", postController.getPostById);
router.post("/api/posts", postController.createPost);
router.put("/api/posts/:id", postController.updatePost);
router.delete("/api/posts/:id", postController.deletePost);

export default router;
