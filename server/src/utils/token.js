import crypto from "node:crypto";

export function createToken() {
  return crypto.randomBytes(24).toString("hex");
}
