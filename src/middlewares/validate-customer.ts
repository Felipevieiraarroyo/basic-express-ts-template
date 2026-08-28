import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

const customerSchema = z.object({
  nombre: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres"),

  email: z
    .string()
    .email("El email no es válido"),

  phone_number: z
    .string()
    .min(8, "El teléfono debe tener al menos 8 caracteres")
});

export function validateCustomer(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const result = customerSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: "Datos inválidos",
      details: result.error.issues
    });
  }

  req.body = result.data;

  next();
}