import { prisma } from "../../libs/prisma";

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
