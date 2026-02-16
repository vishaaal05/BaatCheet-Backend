import { prisma } from "../../libs/prisma";
import { getIO } from "../../libs/socket";

export async function sendMessageService(params: {
    conversationId: number;
    senderId: number;
    text?: string;
    clientId?: string;
}) {
    const { conversationId, senderId, text, clientId } = params;


    const member = await prisma.conversationMember.findUnique({
        where: {
            userId_conversationId: {
                userId: senderId,
                conversationId,
            },
        }, 
    });

    if (!member) {
        throw new Error("Not a member of conversation");
    }

    const message = await prisma.message.create({
        data: {
            conversationId,
            senderId,
            text,
            type: "text",
            clientId,
        },
    });

    const io = getIO();

    io.to(`conversation_${conversationId}`)
        .emit("message:new", message);

    const others = await prisma.conversationMember.findMany({
        where: {
            conversationId,
            NOT: { userId: senderId },
        },
        select: { userId: true },
    });

    if (others.length) {
        await prisma.messageStatus.createMany({
            data: others.map(o => ({
                messageId: message.id,
                userId: o.userId,
            })),
        });
    }

    return message;
}

export async function markReadService(
    conversationId: number,
    userId: number
) {
    const now = new Date();

    // ✅ mark all delivered messages as read
    await prisma.messageStatus.updateMany({
        where: {
            userId,
            message: { conversationId },
            readAt: null,
        },
        data: { readAt: now },
    });

    // ✅ update member pointer
    await prisma.conversationMember.update({
        where: {
            userId_conversationId: {
                userId,
                conversationId,
            },
        },
        data: {
            lastReadAt: now,
        },
    });

    // ✅ emit read receipt
    const io = getIO();
    io.to(`conversation_${conversationId}`)
        .emit("message:read", {
            conversationId,
            userId,
            readAt: now,
        });

    return { ok: true };
}

export async function getMessagesService(
  conversationId: number,
  userId: number
) {
  const member = await prisma.conversationMember.findUnique({
    where: {
      userId_conversationId: {
        userId,
        conversationId,
      },
    },
  });

  if (!member) {
    throw new Error("Not a member of this conversation");
  }

  const messages = await prisma.message.findMany({
    where: {
      conversationId,
      deletedForAllAt: null,
    },
    orderBy: {
      createdAt: "desc", 
    },
    take: 50, 
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      },
    },
  });

  return messages;
}
