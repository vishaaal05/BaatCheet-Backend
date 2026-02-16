import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import { asyncHandler } from "../../utils/asyncHandler";
import { getMessagesService, markReadService, sendMessageService } from "./message.service";

export const sendMessageController = asyncHandler(
    async (req: AuthRequest, res: Response) => {
        const senderId = req.userId;
        const { conversationId, text, clientId } = req.body;

        const msg = await sendMessageService({
            conversationId: Number(conversationId),
            senderId: senderId!,
            text,
            clientId,
        });

        res.json(msg);
    }
);

export const markReadController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.userId!;
    const conversationId = Number(req.params.id);

    console.log("Marking read for conversation", conversationId, "and user", userId);
    const r = await markReadService(
      conversationId,
      userId
    );

    res.json(r);
  }
);

export const getMessagesController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.userId!;
    const conversationId = Number(req.params.id);

    if (!conversationId) {
      return res.status(400).json({ message: "Invalid conversation id" });
    }

    const messages = await getMessagesService(
      conversationId,
      userId
    );

    res.json(messages);
  }
);
