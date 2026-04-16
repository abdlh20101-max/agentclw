import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const apiKeysTable = pgTable("api_keys", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  key: text("key").notNull().unique(),
  active: boolean("active").notNull().default(true),
  totalCalls: integer("total_calls").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertApiKeySchema = createInsertSchema(apiKeysTable).omit({ id: true, totalCalls: true, createdAt: true });
export type InsertApiKey = z.infer<typeof insertApiKeySchema>;
export type ApiKey = typeof apiKeysTable.$inferSelect;

export const agentLogsTable = pgTable("agent_logs", {
  id: serial("id").primaryKey(),
  agentType: text("agent_type").notNull(),
  apiKeyId: integer("api_key_id"),
  apiKeyName: text("api_key_name").notNull().default("demo"),
  tokensUsed: integer("tokens_used").notNull().default(0),
  processingMs: integer("processing_ms").notNull().default(0),
  success: boolean("success").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertAgentLogSchema = createInsertSchema(agentLogsTable).omit({ id: true, createdAt: true });
export type InsertAgentLog = z.infer<typeof insertAgentLogSchema>;
export type AgentLog = typeof agentLogsTable.$inferSelect;
