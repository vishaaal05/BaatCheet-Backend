import { Router } from "express";
import {
  markReadController,
  sendMessageController,
} from "./message.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/send", authMiddleware, sendMessageController);
router.post("/:id/read", authMiddleware, markReadController);

export default router;
