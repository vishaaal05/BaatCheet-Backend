import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import conversationRoutes from "../modules/conversation/conversation.routes";
import messageRoutes from "../modules/message/message.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/conversation", conversationRoutes)
router.use("/message", messageRoutes);

export default router;
