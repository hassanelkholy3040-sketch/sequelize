import { fn, col } from "sequelize";
import { Post, User, Comment } from "../../DB/models/index.js";
import { AppError } from "../../utils/error.js";

export const createPost = async (req, res) => {
  const { title, content, userId } = req.body ?? {};

  const post = new Post({ title, content, userId });
  await post.save();

  res.status(201).json({ message: "Post created successfully." });
};

export const deletePost = async (req, res) => {
  const { userId } = req.body ?? {};
  if (!userId) throw new AppError("userId is required.");

  const post = await Post.findByPk(req.params.postId);
  if (!post) throw new AppError("Post not found.", 404);

  if (post.userId !== Number(userId)) {
    throw new AppError("You are not authorized to delete this post.", 403);
  }

  await post.destroy(); // soft delete
  res.json({ message: "Post deleted." });
};

export const getDetails = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, as: "user", attributes: ["id", "name"] },
      { model: Comment, as: "comments", attributes: ["id", "content"] },
    ],
    order: [["id", "ASC"]],
  });

  res.json(posts);
};

export const getCommentCount = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title", [fn("COUNT", col("comments.id")), "commentCount"]],
    include: [{ model: Comment, as: "comments", attributes: [] }],
    group: ["Post.id"],
    order: [["id", "ASC"]],
  });

  res.json(posts);
};
