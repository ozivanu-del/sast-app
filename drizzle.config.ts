import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/schema/db.ts",
  out: "./drizzle",
  dialect: "sqlite",
  driver: "d1-http",
  dbCredentials: {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID || "",
    databaseId: process.env.DATABASE_ID || "",
    token: process.env.CLOUDFLARE_API_TOKEN || "",
  },
});
