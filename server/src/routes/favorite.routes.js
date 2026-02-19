import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  addFavorite,
  removeFavorite,
} from "../controllers/favorite.controller.js";

const router = express.Router();

router.post("/:productId", authMiddleware, addFavorite);
router.delete("/:productId", authMiddleware, removeFavorite);

export default router;
