import { defineMiddleware, sequence } from "astro/middleware";
import { auth } from "./lib/auth";

const authLayer = defineMiddleware(async (context, next) => {
  const isAuthed = await auth.api.getSession({
    headers: context.request.headers,
  });
  if (isAuthed) {
    context.locals.user = isAuthed.user;
    context.locals.session = isAuthed.session;
  } else {
    context.locals.user = null;
    context.locals.session = null;
  }
  return next();
});

const protectSQLitePage = defineMiddleware((ctx, next) => {
  console.log(`Middleware: ${ctx.request.url}`);

  if (ctx.url.pathname === "/sqlite") {
    return ctx.rewrite("/login");
  }

  return next();
});

export const onRequest = sequence(authLayer);
