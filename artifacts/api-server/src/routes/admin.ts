import { Router } from "express";
import { generateAdminToken, verifyAdminToken } from "../middlewares/adminAuth";
import { AdminLoginBody } from "@workspace/api-zod";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

router.post("/admin/login", async (req, res) => {
  try {
    const parsed = AdminLoginBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request" });
      return;
    }

    if (parsed.data.password !== ADMIN_PASSWORD) {
      res.status(401).json({ error: "비밀번호가 올바르지 않습니다" });
      return;
    }

    const token = generateAdminToken();
    res.json({ success: true, token });
  } catch (err) {
    req.log.error({ err }, "Admin login failed");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
