import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import { asyncHandler } from "../../utils/asyncHandler";
import { createPrivateConversationService } from "./conversation.service";

export const createPrivateController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.userId;

    const otherUserId = req.body?.userId;

    if (!otherUserId) {
      return res.status(400).json({ message: "Invalid other user ID" });
    }

    const convo = await createPrivateConversationService(
      userId!,
      otherUserId
    );

    res.json(convo);
  }
);
