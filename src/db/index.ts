import { drizzle } from 'drizzle-orm/libsql';

const db = drizzle("file:database.db");

export default db