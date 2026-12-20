import assert from "node:assert/strict";
import { GET } from "../app/api/consent/route";
import {
  allowsAdSense,
  lifetime,
  off,
  on,
  policyFor,
  resolveConsent,
  savedChoice,
  version,
} from "./consent";

async function check() {
  for (const country of [null, "XX", "T1", "CH", "IE", "GB", "IS", "NO", "LI"])
    assert.equal(allowsAdSense(country), false);
  for (const country of ["US", "VE", "BR"])
    assert.equal(allowsAdSense(country), true);
  for (const country of ["DE", "NO", "GB", "BR"]) {
    const response = GET(
      new Request("https://example.org/api/consent", {
        headers: { "CF-IPCountry": country },
      })
    );
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.deepEqual(await response.json(), {
      policy: "opt-in",
      ads: country === "BR",
    });
  }
  for (const country of ["VE", "XX", "T1", null])
    assert.equal(policyFor(country), "none");
  assert.equal(policyFor("US"), "opt-out");
  const blocked = GET(
    new Request("https://example.org/api/consent", {
      headers: { "Sec-GPC": "1" },
    })
  );
  const { policy } = await blocked.json();
  assert.deepEqual(resolveConsent(policy, on, false), {
    gpc: true,
    choice: off,
    prompt: false,
  });
  assert.deepEqual(resolveConsent("opt-in", undefined, false), {
    gpc: false,
    choice: off,
    prompt: true,
  });
  assert.deepEqual(resolveConsent(undefined, undefined, false), {
    gpc: false,
    choice: off,
    prompt: false,
  });
  const mixed = { analytics: true, marketing: false };
  const cookie = (v: number, timestamp: number) =>
    `other=1; site_consent=${encodeURIComponent(JSON.stringify({ v, timestamp, ...mixed }))}`;
  assert.deepEqual(savedChoice(cookie(version, Date.now())), mixed);
  assert.equal(savedChoice(cookie(version - 1, Date.now())), undefined);
  assert.equal(
    savedChoice(cookie(version, Date.now() - lifetime * 1000)),
    undefined
  );
  assert.equal(savedChoice("site_consent=%"), undefined);
  assert.equal(savedChoice("CookieConsent=true"), undefined);
  for (const policy of ["opt-in", "opt-out", "none"]) {
    for (const choice of [on, off, mixed]) {
      assert.deepEqual(resolveConsent(policy, choice, false), {
        gpc: false,
        choice,
        prompt: false,
      });
      assert.deepEqual(resolveConsent(policy, choice, true), {
        gpc: true,
        choice: off,
        prompt: false,
      });
    }
    if (policy !== "opt-in")
      assert.deepEqual(resolveConsent(policy, undefined, false), {
        gpc: false,
        choice: on,
        prompt: false,
      });
  }
  console.log("consent: ok");
}
void check();
