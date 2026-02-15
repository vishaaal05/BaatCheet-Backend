import { Router } from "express";
import { createPrivateController } from "./conversation.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router();

router.post("/private", authMiddleware, createPrivateController);

export default router;