import { Router } from "express";
import { db, applicationsTable } from "@workspace/db";
import { eq, desc, count, sql } from "drizzle-orm";
import { adminAuth } from "../middlewares/adminAuth";
import { SubmitApplicationBody, UpdateApplicationStatusBody } from "@workspace/api-zod";

const router = Router();

router.post("/applications", async (req, res) => {
  try {
    const parsed = SubmitApplicationBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request body" });
      return;
    }

    const { name, phone, carrier, age, incomeStatus, loanAmount, basicLivelihood, fourInsurances, disabilityRegistered } = parsed.data;

    const [application] = await db
      .insert(applicationsTable)
      .values({
        name,
        phone,
        carrier: carrier ?? null,
        age,
        incomeStatus,
        loanAmount,
        basicLivelihood: basicLivelihood ?? null,
        fourInsurances: fourInsurances ?? null,
        disabilityRegistered: disabilityRegistered ?? null,
        status: "pending",
      })
      .returning();

    const result = {
      id: application.id,
      name: application.name,
      phone: application.phone,
      carrier: application.carrier,
      age: application.age,
      incomeStatus: application.incomeStatus,
      loanAmount: application.loanAmount,
      basicLivelihood: application.basicLivelihood,
      fourInsurances: application.fourInsurances,
      disabilityRegistered: application.disabilityRegistered,
      status: application.status,
      createdAt: application.createdAt.toISOString(),
      updatedAt: application.updatedAt.toISOString(),
    };

    try {
      const { sendTelegramNotification } = await import("../lib/telegram");
      await sendTelegramNotification(result);
    } catch {
      req.log.warn("Telegram notification failed, continuing");
    }

    res.status(201).json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to submit application");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/admin/applications", adminAuth, async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const offset = (page - 1) * limit;
    const status = req.query.status as string | undefined;

    const whereClause = status ? eq(applicationsTable.status, status) : undefined;

    const [applications, totalResult] = await Promise.all([
      db
        .select()
        .from(applicationsTable)
        .where(whereClause)
        .orderBy(desc(applicationsTable.createdAt))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: count() })
        .from(applicationsTable)
        .where(whereClause),
    ]);

    res.json({
      applications: applications.map((a) => ({
        ...a,
        createdAt: a.createdAt.toISOString(),
        updatedAt: a.updatedAt.toISOString(),
      })),
      total: Number(totalResult[0]?.count ?? 0),
      page,
      limit,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to list applications");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/admin/applications/:id", adminAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    const [application] = await db
      .select()
      .from(applicationsTable)
      .where(eq(applicationsTable.id, id));

    if (!application) {
      res.status(404).json({ error: "Application not found" });
      return;
    }

    res.json({
      ...application,
      createdAt: application.createdAt.toISOString(),
      updatedAt: application.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get application");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/admin/applications/:id", adminAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    const parsed = UpdateApplicationStatusBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request body" });
      return;
    }

    const [updated] = await db
      .update(applicationsTable)
      .set({
        status: parsed.data.status,
        updatedAt: new Date(),
      })
      .where(eq(applicationsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Application not found" });
      return;
    }

    res.json({
      ...updated,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update application");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/admin/applications/:id", adminAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!id) {
      res.status(400).json({ error: "Invalid ID" });
      return;
    }

    const [deleted] = await db
      .delete(applicationsTable)
      .where(eq(applicationsTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "Application not found" });
      return;
    }

    res.json({ success: true, message: "Application deleted" });
  } catch (err) {
    req.log.error({ err }, "Failed to delete application");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/admin/stats", adminAuth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [total, todayCount, pending, approved, rejected] = await Promise.all([
      db.select({ count: count() }).from(applicationsTable),
      db.select({ count: count() }).from(applicationsTable)
        .where(sql`${applicationsTable.createdAt} >= ${today}`),
      db.select({ count: count() }).from(applicationsTable)
        .where(eq(applicationsTable.status, "pending")),
      db.select({ count: count() }).from(applicationsTable)
        .where(eq(applicationsTable.status, "approved")),
      db.select({ count: count() }).from(applicationsTable)
        .where(eq(applicationsTable.status, "rejected")),
    ]);

    res.json({
      totalApplications: Number(total[0]?.count ?? 0),
      todayApplications: Number(todayCount[0]?.count ?? 0),
      pendingApplications: Number(pending[0]?.count ?? 0),
      approvedApplications: Number(approved[0]?.count ?? 0),
      rejectedApplications: Number(rejected[0]?.count ?? 0),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
