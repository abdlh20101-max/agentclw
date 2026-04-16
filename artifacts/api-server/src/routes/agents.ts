import { Router } from "express";
import { db, agentLogsTable, apiKeysTable } from "@workspace/db";
import { runAgent, type AgentType } from "../lib/openai.js";
import { eq } from "drizzle-orm";

const router = Router();

async function handleAgentRequest(
  req: import("express").Request,
  res: import("express").Response,
  agentType: AgentType
) {
  const { content, apiKey, language = "ar" } = req.body as {
    content: string;
    apiKey?: string;
    language?: "ar" | "en";
  };

  if (!content || typeof content !== "string" || content.trim().length === 0) {
    res.status(400).json({ error: "content is required" });
    return;
  }

  let apiKeyName = "demo";
  let apiKeyId: number | undefined;

  if (apiKey) {
    const keyRecord = await db
      .select()
      .from(apiKeysTable)
      .where(eq(apiKeysTable.key, apiKey))
      .limit(1);

    if (keyRecord.length === 0 || !keyRecord[0].active) {
      res.status(401).json({ error: "Invalid or inactive API key" });
      return;
    }

    apiKeyName = keyRecord[0].name;
    apiKeyId = keyRecord[0].id;

    await db
      .update(apiKeysTable)
      .set({ totalCalls: keyRecord[0].totalCalls + 1 })
      .where(eq(apiKeysTable.id, keyRecord[0].id));
  }

  let result: Awaited<ReturnType<typeof runAgent>>;
  let success = true;

  try {
    result = await runAgent(agentType, content.trim(), language as "ar" | "en");
  } catch (err) {
    success = false;
    await db.insert(agentLogsTable).values({
      agentType,
      apiKeyId,
      apiKeyName,
      tokensUsed: 0,
      processingMs: 0,
      success: false,
    });
    req.log.error({ err }, "Agent error");
    res.status(500).json({ error: "Agent processing failed" });
    return;
  }

  await db.insert(agentLogsTable).values({
    agentType,
    apiKeyId,
    apiKeyName,
    tokensUsed: result.tokensUsed,
    processingMs: result.processingMs,
    success,
  });

  res.json({
    result: result.result,
    agentType,
    tokensUsed: result.tokensUsed,
    processingMs: result.processingMs,
  });
}

router.post("/agents/medical", (req, res) => handleAgentRequest(req, res, "medical"));
router.post("/agents/legal", (req, res) => handleAgentRequest(req, res, "legal"));
router.post("/agents/data", (req, res) => handleAgentRequest(req, res, "data"));
router.post("/agents/realestate", (req, res) => handleAgentRequest(req, res, "realestate"));
router.post("/agents/email", (req, res) => handleAgentRequest(req, res, "email"));

export default router;
