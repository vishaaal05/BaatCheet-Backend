import { Router } from "express";
import { sendMessageController } from "./message.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/send", authMiddleware, sendMessageController);

export default router;
