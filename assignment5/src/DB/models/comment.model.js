import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";

export class Comment extends Model {}

Comment.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notNull: { msg: "Content is required." }, notEmpty: { msg: "Content is required." } },
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: { msg: "postId is required." } },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: { msg: "userId is required." } },
    },
  },
  { sequelize, modelName: "Comment", tableName: "comments", timestamps: true }
);
