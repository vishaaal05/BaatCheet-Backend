import { Server } from "socket.io";

let io: Server;

export function setIO(instance: Server) {
  io = instance;
}

export function getIO(): Server {
  if (!io) throw new Error("IO not initialized");
  return io;
}
