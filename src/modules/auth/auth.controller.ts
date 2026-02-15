import { Request, Response } from "express";
import { signupService, loginService } from "./auth.service";
import { signupSchema, loginSchema } from "./auth.validation";
import { asyncHandler } from "../../utils/asyncHandler";

export const signupController = asyncHandler(async (req: Request, res: Response) => {
    const data = signupSchema.parse(req.body);
    const result = await signupService(data);
    res.json(result);
});

export const loginController = asyncHandler(async (req: Request, res: Response) => {
    const data = loginSchema.parse(req.body);
    const result = await loginService(data);
    res.json(result);
});

