import { Router } from "express";
import {
  getMessagesController,
  markReadController,
  sendMessageController,
} from "./message.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/send", authMiddleware, sendMessageController);
router.post("/:id/read", authMiddleware, markReadController);
router.get("/:id", authMiddleware, getMessagesController);

export default router;
