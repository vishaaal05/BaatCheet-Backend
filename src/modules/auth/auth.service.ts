import { prisma } from "../../libs/prisma";
import { hashPassword, comparePassword } from "../../libs/password";
import { signToken } from "../../libs/jwt";

export async function signupService(data: {
  name: string;
  email: string;
  password: string;
}) {
  const exists = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (exists) throw new Error("Email already used");

  const password = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password,
    },
  });

  const token = signToken(user.id);

  return { user, token };
}

export async function loginService(data: {
  email: string;
  password: string;
}) {
  const user = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (!user) throw new Error("Invalid credentials");

  const ok = await comparePassword(data.password, user.password);
  if (!ok) throw new Error("Invalid credentials");

  const token = signToken(user.id);

  return { user, token };
}
