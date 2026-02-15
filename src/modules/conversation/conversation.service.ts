import { prisma } from "../../libs/prisma";

export async function createPrivateConversationService(
  userA: number,
  userB: number
) {

  const users = await prisma.user.findMany({
    where: {
      id: { in: [userA, userB] },
    },
    select: { id: true },
  });

  if (users.length !== 2) {
    throw new Error("One or more users not found");
  }

  // existing check
  const existing = await prisma.conversation.findFirst({
    where: {
      isGroup: false,
      members: {
        some: { userId: userA },
      },
      AND: {
        members: {
          some: { userId: userB },
        },
      },
    },
    include: { members: true },
  });

  if (existing && existing.members.length === 2) {
    return existing;
  }

  // create
  return prisma.conversation.create({
    data: {
      isGroup: false,
      members: {
        create: [
          { userId: userA },
          { userId: userB },
        ],
      },
    },
  });
}

