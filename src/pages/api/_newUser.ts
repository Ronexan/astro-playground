import type { APIRoute } from "astro";
import db from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const POST: APIRoute = async (ctx) => {
  const data = await ctx.request.json()

  if (!data.username || data.username.trim() === "") {
    return Response.json("Provide a username", {status: 400})
  }

  try {
    const usersWithName = await db.select().from(users).where(eq(users.username, data.username))

    if (usersWithName.length !== 0) {
      return Response.json({error: "That username is taken"}, {status: 400})
    }
    
    await db.insert(users).values({
      username: data.username
    })
  }catch (err: any) {
    console.log(err)
    return Response.json({error: err.message}, {status: 500})
  }

  return Response.json("Success")
}
