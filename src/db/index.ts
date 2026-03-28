import { drizzle } from 'drizzle-orm/libsql';
import "dotenv/config"

const db = drizzle({
  connection: {
    url: process.env.DATABASE_URL || "Database URL",
    authToken: process.env.DATABASE_TOKEN || "Database Token",
  }
});

export default db