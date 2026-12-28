import { DataTypes, ValidationError } from "sequelize";
import { sequelize } from "../connection.js";

const checkNameLength = (user) => {
  if (!user.name || user.name.trim().length <= 2) {
    throw new ValidationError("Name must be greater than 2 characters.", []);
  }
};

export const User = sequelize.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notNull: { msg: "Name is required." } },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notNull: { msg: "Email is required." },
        isEmail: { msg: "Invalid email format." },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: "Password is required." },
        checkPasswordLength(value) {
          if (String(value).length <= 6) {
            throw new Error("Password must be greater than 6 characters.");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
      validate: { isIn: { args: [["user", "admin"]], msg: "Role must be user or admin." } },
    },
  },
  {
    tableName: "users",
    timestamps: true,
    hooks: { beforeCreate: checkNameLength },
  }
);
