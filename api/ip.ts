export const config = {
  runtime: "edge",
};

export default function handler(request: Request): Response {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip =
    forwarded.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  return new Response(JSON.stringify({ ip }), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
    },
  });
}
