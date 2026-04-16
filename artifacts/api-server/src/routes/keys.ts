import { Router } from "express";
import { db, apiKeysTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { generateApiKey } from "../lib/keygen.js";

const router = Router();

router.get("/keys", async (req, res) => {
  const keys = await db.select().from(apiKeysTable).orderBy(apiKeysTable.createdAt);
  res.json(keys);
});

router.post("/keys", async (req, res) => {
  const { name } = req.body as { name: string };

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    res.status(400).json({ error: "name is required" });
    return;
  }

  const key = generateApiKey();
  const [created] = await db
    .insert(apiKeysTable)
    .values({ name: name.trim(), key })
    .returning();

  res.status(201).json(created);
});

router.delete("/keys/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  await db.delete(apiKeysTable).where(eq(apiKeysTable.id, id));
  res.json({ success: true });
});

export default router;
