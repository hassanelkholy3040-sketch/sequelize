import { Op } from "sequelize";
import { Comment, User, Post } from "../../DB/models/index.js";
import { AppError } from "../../utils/error.js";

export const createBulk = async (req, res) => {
  const { comments } = req.body ?? {};
  if (!Array.isArray(comments) || comments.length === 0) {
    throw new AppError("comments must be a non-empty array.");
  }

  await Comment.bulkCreate(comments, { validate: true, fields: ["content", "postId", "userId"] });
  res.status(201).json({ message: "comments created." });
};

export const updateComment = async (req, res) => {
  const { userId, content } = req.body ?? {};
  if (!userId || !content) throw new AppError("userId and content are required.");

  const comment = await Comment.findByPk(req.params.commentId);
  if (!comment) throw new AppError("comment not found.", 404);

  if (comment.userId !== Number(userId)) {
    throw new AppError("You are not authorized to update this comment.", 403);
  }

  comment.content = content;
  await comment.save();
  res.json({ message: "Comment updated." });
};

export const findOrCreate = async (req, res) => {
  const { postId, userId, content } = req.body ?? {};
  if (!postId || !userId || !content) {
    throw new AppError("postId, userId and content are required.");
  }

  const [comment, created] = await Comment.findOrCreate({ where: { postId, userId, content } });
  res.status(created ? 201 : 200).json({ comment, created });
};

export const search = async (req, res) => {
  const { word } = req.query;
  if (!word) throw new AppError("word query is required.");

  const safeWord = String(word).replace(/[\\%_]/g, "\\$&");
  const { count, rows } = await Comment.findAndCountAll({
    where: { content: { [Op.like]: `%${safeWord}%` } },
  });
  if (count === 0) throw new AppError("no comments found.", 404);

  res.json({ count, comments: rows });
};

export const newest = async (req, res) => {
  const comments = await Comment.findAll({
    where: { postId: req.params.postId },
    attributes: ["id", "content", "createdAt"],
    order: [["createdAt", "DESC"], ["id", "DESC"]],
    limit: 3,
  });

  res.json(comments);
};

export const getDetails = async (req, res) => {
  const comment = await Comment.findByPk(req.params.id, {
    attributes: ["id", "content"],
    include: [
      { model: User, as: "user", attributes: ["id", "name", "email"] },
      { model: Post, as: "post", attributes: ["id", "title", "content"] },
    ],
  });
  if (!comment) throw new AppError("no comment found", 404);

  res.json(comment);
};
