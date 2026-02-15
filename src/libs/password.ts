import bcrypt from "bcrypt";

export function hashPassword(p: string) {
  return bcrypt.hash(p, 10);
}

export function comparePassword(p: string, hash: string) {
  return bcrypt.compare(p, hash);
}
