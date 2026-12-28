import { DataTypes, Model } from "sequelize";
import { sequelize } from "../connection.js";

export class Post extends Model {}

Post.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: "Title is required." }, notEmpty: { msg: "Title is required." } },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notNull: { msg: "Content is required." } },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: { msg: "userId is required." } },
    },
  },
  { sequelize, modelName: "Post", tableName: "posts", timestamps: true, paranoid: true }
);
