import { Request, Response, NextFunction } from "express";
import crypto from "crypto";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const SESSION_SECRET = process.env.SESSION_SECRET || "a1capital-secret-2024";

export function generateAdminToken(): string {
  const payload = `${ADMIN_PASSWORD}:${SESSION_SECRET}`;
  return crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
}

export function verifyAdminToken(token: string): boolean {
  const expected = generateAdminToken();
  try {
    return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function adminAuth(req: Request, res: Response, next: NextFunction): void {
  const token = req.headers["x-admin-token"] as string;
  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}
