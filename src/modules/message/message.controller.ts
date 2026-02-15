import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import { asyncHandler } from "../../utils/asyncHandler";
import { sendMessageService } from "./message.service";
import { getIO } from "../../libs/socket";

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

        const io = getIO();

        io.to(`conversation_${conversationId}`)
            .emit("message:new", msg);


        res.json(msg);
    }
);
