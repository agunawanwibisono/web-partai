import { describe, it, expect, beforeEach } from "vitest";
import { checkRateLimit, resetRateLimitStore } from "@/lib/rate-limit";
import { cn } from "@/lib/utils";

describe("Utils & Rate Limiter Tests", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it("cn correctly combines and merges tailwind classnames", () => {
    const res = cn("px-2 py-1", "bg-red-500", { "text-white": true, "opacity-50": false });
    expect(res).toContain("px-2");
    expect(res).toContain("bg-red-500");
    expect(res).toContain("text-white");
    expect(res).not.toContain("opacity-50");
  });

  it("rate limiter allows requests up to limit and rejects beyond limit", () => {
    const testIp = "192.168.1.100";
    const limit = 3;
    const windowMs = 10000;

    const req1 = checkRateLimit(testIp, limit, windowMs);
    expect(req1.success).toBe(true);
    expect(req1.remaining).toBe(2);

    const req2 = checkRateLimit(testIp, limit, windowMs);
    expect(req2.success).toBe(true);
    expect(req2.remaining).toBe(1);

    const req3 = checkRateLimit(testIp, limit, windowMs);
    expect(req3.success).toBe(true);
    expect(req3.remaining).toBe(0);

    const req4 = checkRateLimit(testIp, limit, windowMs);
    expect(req4.success).toBe(false);
    expect(req4.remaining).toBe(0);
  });
});
