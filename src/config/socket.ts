import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import { redis } from "./redis";
import { setIO } from "../libs/socket";

export function initSocket(server: any) {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  const pub = redis.duplicate();
  const sub = redis.duplicate();
  io.adapter(createAdapter(pub, sub));

  setIO(io);

  io.on("connection", (socket) => {
    console.log("socket connected", socket.id);

    socket.on("join_user", (userId: number) => {
      socket.join(`user_${userId}`);
      console.log("joined user room", userId);
    });

    socket.on("join_conversation", (conversationId: number) => {
      socket.join(`conversation_${conversationId}`);
      console.log("joined conversation", conversationId);
    });

    socket.on("disconnect", () => {
      console.log("socket disconnect", socket.id);
    });
  });

  return io;
}
