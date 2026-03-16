import { serve } from "bun";
import index from "./index.html";

const server = serve({
  routes: {
    "/*": index,

    "/api/ip": {
      GET(req): Response {
        const forwarded = req.headers.get("x-forwarded-for");
        const ip = forwarded
          ? (forwarded.split(",")[0] ?? "").trim()
          : server.requestIP(req)?.address ?? "unknown";
        return Response.json({ ip });
      },
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
