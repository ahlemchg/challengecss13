import Post from "../models/Post.js";

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    if (req.xhr || req.headers.accept.indexOf("json") > -1) {
      return res.json(posts);
    }
    res.render("index", { posts });
  } catch (error) {
    res.status(500).send("Server Error");
  }
};

export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }

    if (req.xhr || req.headers.accept.indexOf("json") > -1) {
      return res.json(post);
    }
    res.render("post", { post });
  } catch (error) {
    res.status(500).send("Server Error");
  }
};

export const createPost = async (req, res) => {
  try {
    const { title, content, category, image, icon } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    const newPost = new Post({
      title,
      content,
      category: category || "General",
      image: image || undefined,
      icon: icon || undefined,
    });

    await newPost.save();

    if (req.xhr || req.headers.accept.indexOf("json") > -1) {
      return res.status(201).json(newPost);
    }
    res.redirect("/");
  } catch (error) {
    res.status(500).send("Server Error");
  }
};

export const renderCreateForm = (req, res) => {
  res.render("create");
};

export const renderEditForm = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    res.render("edit", { post });
  } catch (error) {
    res.status(500).send("Server Error");
  }
};

export const updatePost = async (req, res) => {
  try {
    const { title, content, category, image, icon } = req.body;
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        category,
        image,
        icon,
      },
      { new: true },
    );

    if (!post) {
      return res.status(404).send("Post not found");
    }

    if (req.xhr || req.headers.accept.indexOf("json") > -1) {
      return res.json(post);
    }
    res.redirect(`/${post._id}`);
  } catch (error) {
    res.status(500).send("Server Error");
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }

    if (req.xhr || req.headers.accept.indexOf("json") > -1) {
      return res.status(204).send();
    }
    res.redirect("/");
  } catch (error) {
    res.status(500).send("Server Error");
  }
};
