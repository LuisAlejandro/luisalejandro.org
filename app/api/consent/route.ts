import { policyFor } from "@lib/consent";

export function GET(request: Request) {
  return Response.json(
    {
      policy:
        request.headers.get("sec-gpc") === "1"
          ? "blocked"
          : policyFor(request.headers.get("cf-ipcountry")),
    },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
