import { Router } from "express";
import { z } from "zod";
import { validateBody } from "../middleware/validate";

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  age: z.number().int().positive(),
});

interface RegisterInput {
  email: string;
  password: string;
  age: number;
}

interface RegisterResponse {
  message: string;
  email: string;
}

export const registerRouter = Router();

registerRouter.post("/register", validateBody(registerSchema), (req, res) => {
  const { email } = req.body as RegisterInput;
  const body: RegisterResponse = {
    message: "User registered successfully",
    email,
  };
  res.status(201).json(body);
});
