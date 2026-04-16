import crypto from "crypto";

export function generateApiKey(): string {
  const prefix = "aclw";
  const random = crypto.randomBytes(20).toString("hex");
  return `${prefix}_${random}`;
}
