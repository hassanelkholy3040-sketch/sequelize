import { Router } from "express";
import * as commentService from "./comment.service.js";

const router = Router();

router.post("/", commentService.createBulk);
router.post("/find-or-create", commentService.findOrCreate);
router.get("/search", commentService.search);
router.get("/newest/:postId", commentService.newest);
router.get("/details/:id", commentService.getDetails);
router.patch("/:commentId", commentService.updateComment);

export default router;
