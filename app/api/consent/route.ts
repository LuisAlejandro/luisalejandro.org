import { allowsAdSense, policyFor } from "@lib/consent";

export function GET(request: Request) {
  const country = request.headers.get("cf-ipcountry");
  const blocked = request.headers.get("sec-gpc") === "1";
  return Response.json(
    {
      policy: blocked ? "blocked" : policyFor(country),
      ads: !blocked && allowsAdSense(country),
    },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
