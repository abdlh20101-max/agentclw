import { Router } from "express";
import { db, agentLogsTable, apiKeysTable } from "@workspace/db";
import { sql, desc, gte } from "drizzle-orm";

const router = Router();

router.get("/admin/stats", async (req, res) => {
  const [totalCallsResult] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(agentLogsTable);

  const [totalKeysResult] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(apiKeysTable);

  const [activeKeysResult] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(apiKeysTable)
    .where(sql`active = true`);

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const [callsTodayResult] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(agentLogsTable)
    .where(gte(agentLogsTable.createdAt, todayStart));

  const agentBreakdownRaw = await db
    .select({
      agent: agentLogsTable.agentType,
      calls: sql<number>`count(*)::int`,
    })
    .from(agentLogsTable)
    .groupBy(agentLogsTable.agentType)
    .orderBy(desc(sql`count(*)`));

  const totalCalls = totalCallsResult?.count ?? 0;
  const agentBreakdown = agentBreakdownRaw.map((row) => ({
    agent: row.agent,
    calls: row.calls,
    percentage: totalCalls > 0 ? Math.round((row.calls / totalCalls) * 100) : 0,
  }));

  const recentActivity = await db
    .select()
    .from(agentLogsTable)
    .orderBy(desc(agentLogsTable.createdAt))
    .limit(10);

  res.json({
    totalCalls,
    totalKeys: totalKeysResult?.count ?? 0,
    activeKeys: activeKeysResult?.count ?? 0,
    callsToday: callsTodayResult?.count ?? 0,
    agentBreakdown,
    recentActivity,
  });
});

router.get("/admin/logs", async (req, res) => {
  const { agent, limit = "50" } = req.query as { agent?: string; limit?: string };
  const limitNum = Math.min(parseInt(limit, 10) || 50, 200);

  let query = db.select().from(agentLogsTable).$dynamic();

  if (agent) {
    query = query.where(sql`agent_type = ${agent}`);
  }

  const logs = await query.orderBy(desc(agentLogsTable.createdAt)).limit(limitNum);
  res.json(logs);
});

export default router;
