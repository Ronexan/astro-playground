import { defineConfig } from "drizzle-kit";
import "dotenv/config"

export default defineConfig({
  dialect: 'turso',
  schema: './src/db/schema',
  dbCredentials: {
    url: process.env.DATABASE_URL || "Database URL",
    authToken: process.env.DATABASE_TOKEN || "Database Token",
  }
})
