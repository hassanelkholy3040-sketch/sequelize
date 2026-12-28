import express from "express";
import { connectDB } from "./DB/connection.js";
import "./DB/models/index.js";
import userRouter from "./modules/user/user.controller.js";
import postRouter from "./modules/post/post.controller.js";
import commentRouter from "./modules/comment/comment.controller.js";
import { errorHandler } from "./utils/error.js";

const bootstrap = async () => {
  const app = express();
  const port = process.env.PORT || 3000;

  await connectDB();
  app.use(express.json());

  // الأسايمنت كاتب /users و /user فسمحنا بالاتنين
  app.use(["/users", "/user"], userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  app.use((req, res) => res.status(404).json({ message: "Route not found" }));
  app.use(errorHandler);

  app.listen(port, () => console.log(`Server is running on port ${port}`));
};

export default bootstrap;
